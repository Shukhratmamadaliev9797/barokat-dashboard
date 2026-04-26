type CircuitState = 'closed' | 'open' | 'half_open';

export type CircuitBreakerOptions = {
  failureThreshold: number;
  successThreshold: number;
  openToHalfOpenMs: number;
  timeoutMs: number;
};

const defaultOptions: CircuitBreakerOptions = {
  failureThreshold: 5,
  successThreshold: 2,
  openToHalfOpenMs: 30_000,
  timeoutMs: 5_000,
};

export class CircuitBreaker {
  private state: CircuitState = 'closed';
  private failureCount = 0;
  private successCount = 0;
  private nextAttemptAt = 0;

  constructor(private readonly options: CircuitBreakerOptions = defaultOptions) {}

  async execute<T>(action: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() < this.nextAttemptAt) {
        throw new Error('Circuit breaker is open');
      }
      this.state = 'half_open';
      this.successCount = 0;
    }

    try {
      const result = await withTimeout(action, this.options.timeoutMs);
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess() {
    if (this.state === 'half_open') {
      this.successCount += 1;
      if (this.successCount >= this.options.successThreshold) {
        this.reset();
      }
      return;
    }
    this.reset();
  }

  private onFailure() {
    this.failureCount += 1;
    if (this.failureCount >= this.options.failureThreshold) {
      this.trip();
    }
  }

  private reset() {
    this.state = 'closed';
    this.failureCount = 0;
    this.successCount = 0;
    this.nextAttemptAt = 0;
  }

  private trip() {
    this.state = 'open';
    this.nextAttemptAt = Date.now() + this.options.openToHalfOpenMs;
  }
}

function withTimeout<T>(action: () => Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Circuit breaker timeout'));
    }, timeoutMs);

    action()
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error instanceof Error ? error : new Error('Circuit breaker error'));
      });
  });
}
