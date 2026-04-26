export function describeProxyError(error: unknown): string {
  if (!(error && typeof error === 'object')) return 'unknown_error';

  const maybe = error as {
    message?: unknown;
    code?: unknown;
    errno?: unknown;
    syscall?: unknown;
    address?: unknown;
    port?: unknown;
    config?: { url?: unknown };
    cause?: unknown;
  };

  const chunks: string[] = [];
  if (typeof maybe.code === 'string' && maybe.code) chunks.push(`code=${maybe.code}`);
  if (typeof maybe.errno === 'number') chunks.push(`errno=${maybe.errno}`);
  if (typeof maybe.syscall === 'string' && maybe.syscall) chunks.push(`syscall=${maybe.syscall}`);
  if (typeof maybe.address === 'string' && maybe.address) chunks.push(`address=${maybe.address}`);
  if (typeof maybe.port === 'number') chunks.push(`port=${maybe.port}`);
  if (typeof maybe.config?.url === 'string' && maybe.config.url) chunks.push(`url=${maybe.config.url}`);
  if (typeof maybe.message === 'string' && maybe.message) chunks.push(`message=${maybe.message}`);

  const cause = maybe.cause;
  if (cause && typeof cause === 'object') {
    const c = cause as { code?: unknown; message?: unknown };
    if (typeof c.code === 'string' && c.code) chunks.push(`cause.code=${c.code}`);
    if (typeof c.message === 'string' && c.message) chunks.push(`cause.message=${c.message}`);
  }

  return chunks.length > 0 ? chunks.join(' | ') : 'Error';
}

export function toHeaderRecord(headers: unknown): Record<string, string | string[]> {
  if (!headers || typeof headers !== 'object') return {};
  const record = headers as Record<string, unknown>;
  const out: Record<string, string | string[]> = {};

  for (const [key, value] of Object.entries(record)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      const normalized = value
        .map((entry) => normalizeHeaderValue(entry))
        .filter((entry): entry is string => Boolean(entry));
      if (normalized.length === 0) continue;
      out[key] = key.toLowerCase() === 'set-cookie' ? normalized : normalized.join(',');
      continue;
    }
    const normalized = normalizeHeaderValue(value);
    if (normalized) out[key] = normalized;
  }

  return out;
}

function normalizeHeaderValue(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : undefined;
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  return undefined;
}

