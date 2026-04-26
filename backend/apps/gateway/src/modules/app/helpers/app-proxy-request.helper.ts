import type { Request } from 'express';

export function shouldForwardRawRequest(req: Request): boolean {
  const contentType = String(req.headers['content-type'] ?? '').toLowerCase();
  return contentType.includes('multipart/form-data');
}

export function shouldForwardCookiesToUpstream(path: string): boolean {
  return !matchesPrefix(path, '/auth/login');
}

export function normalizeProxyPath(url: string): string {
  const [pathname] = url.split('?');
  const normalized = (pathname || '/').replace(/^\/+/, '/');
  return normalized;
}

export function stripApiPrefix(path: string): string {
  if (path.startsWith('/api/')) {
    return path.replace(/^\/api/, '');
  }
  if (path === '/api') return '/';
  return path;
}

export function sanitizeHeaders(
  headers: Request['headers'],
  includeCookies = true,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    if (!value) continue;
    out[key] = Array.isArray(value) ? value.join(',') : value;
  }

  if (!includeCookies) {
    delete out.cookie;
    delete out.Cookie;
  }

  // Never trust client-provided actor headers; gateway will set trusted values.
  delete out['x-actor-user-id'];
  delete out['x-actor-username'];
  delete out['X-Actor-User-Id'];
  delete out['X-Actor-Username'];

  delete out.host;
  return out;
}

function matchesPrefix(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}
