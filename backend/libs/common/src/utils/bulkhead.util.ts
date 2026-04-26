export class BulkheadRejectedError extends Error {
  constructor(message = 'Bulkhead queue limit exceeded') {
    super(message);
    this.name = 'BulkheadRejectedError';
  }
}

type BulkheadOptions = {
  maxConcurrency: number;
  maxQueue: number;
};

export class Bulkhead {
  private readonly maxConcurrency: number;
  private readonly maxQueue: number;
  private active = 0;
  private queue: Array<() => void> = [];

  constructor(options: BulkheadOptions) {
    this.maxConcurrency = Math.max(1, options.maxConcurrency);
    this.maxQueue = Math.max(0, options.maxQueue);
  }

  async run<T>(fn: () => Promise<T>): Promise<T> {
    if (this.active >= this.maxConcurrency) {
      if (this.queue.length >= this.maxQueue) {
        throw new BulkheadRejectedError();
      }
      await new Promise<void>((resolve) => this.queue.push(resolve));
    }

    this.active += 1;
    try {
      return await fn();
    } finally {
      this.active -= 1;
      const next = this.queue.shift();
      if (next) next();
    }
  }
}
