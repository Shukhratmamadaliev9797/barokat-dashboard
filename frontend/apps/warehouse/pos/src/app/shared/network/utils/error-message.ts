export function extractErrorMessage(value: unknown): string {
  if (!value) return 'Noma`lum xatolik';
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    const maybe = value as { message?: unknown; error?: unknown };
    if (typeof maybe.message === 'string') return maybe.message;
    if (Array.isArray(maybe.message) && maybe.message.length > 0) {
      return String(maybe.message[0]);
    }
    if (typeof maybe.error === 'string') return maybe.error;
  }
  return 'Noma`lum xatolik';
}

export function toUserSafeError(value: unknown, fallback?: string): string {
  const raw = extractErrorMessage(value).trim();
  if (!raw) return fallback ?? 'Noma`lum xatolik';
  const normalized = raw.toLowerCase();
  const hiddenPatterns = [
    'failed to fetch',
    'network',
    'socket',
    'timeout',
    'typeerror',
    'syntaxerror',
    'internal server error',
    'unexpected',
    'stack',
    'trace',
    'request failed',
  ];

  if (hiddenPatterns.some((pattern) => normalized.includes(pattern))) {
    return fallback ?? "Amalni bajarib bo'lmadi. Qayta urinib ko'ring.";
  }

  return raw;
}
