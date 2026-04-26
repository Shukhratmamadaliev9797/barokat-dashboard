import { toArray } from './branches.api.shared';

export function toPaginatedResults<T>(payload: unknown): T[] {
  if (!payload || typeof payload !== 'object') return [];
  const directResults = (payload as { results?: unknown }).results;
  if (Array.isArray(directResults)) return directResults as T[];
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object') {
    const nestedResults = (data as { results?: unknown }).results;
    if (Array.isArray(nestedResults)) return nestedResults as T[];
  }
  return toArray<T>(payload);
}

export function isBranchDefaultPermission(path: string) {
  return (
    path.startsWith('/api/auth/me') ||
    path.startsWith('/api/auth/refresh') ||
    path.startsWith('/api/auth/logout') ||
    path.startsWith('/api/book-variants') ||
    path.startsWith('/api/books') ||
    path.startsWith('/api/branch') ||
    path.startsWith('/api/branch-') ||
    path.startsWith('/api/replenishment-requests')
  );
}

export function readErrorMessage(payload: unknown): string | undefined {
  if (!payload || typeof payload !== 'object') return undefined;
  const message = (payload as { message?: unknown }).message;
  if (typeof message === 'string' && message.trim()) return message.trim();
  if (Array.isArray(message)) {
    const text = message
      .map((item) => String(item ?? '').trim())
      .filter(Boolean)
      .join(', ');
    if (text) return text;
  }
  return undefined;
}

