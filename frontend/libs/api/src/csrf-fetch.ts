const CSRF_INSTALL_KEY = '__barakotCsrfFetchInterceptorInstalled__';
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

function readCookieValue(name: string): string {
  if (typeof document === 'undefined') return '';

  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(?:^|;\\s*)${escaped}=([^;]+)`);
  const match = document.cookie.match(regex);
  const raw = match?.[1];

  if (!raw) return '';

  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function resolveRequestUrl(input: RequestInfo | URL): URL | null {
  if (typeof window === 'undefined') return null;

  try {
    if (typeof input === 'string') {
      return new URL(input, window.location.origin);
    }

    if (input instanceof URL) {
      return input;
    }

    if (input instanceof Request) {
      return new URL(input.url, window.location.origin);
    }
  } catch {
    return null;
  }

  return null;
}

function isApiRequest(url: URL): boolean {
  return url.pathname === '/api' || url.pathname.startsWith('/api/');
}

function resolveMethod(input: RequestInfo | URL, init?: RequestInit): string {
  const method =
    init?.method ?? (input instanceof Request ? input.method : undefined) ?? 'GET';

  return method.toUpperCase();
}

export function installCsrfFetchInterceptor(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (typeof window.fetch !== 'function') return;

  const markerHost = window as unknown as Record<string, unknown>;
  if (markerHost[CSRF_INSTALL_KEY] === true) return;

  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const method = resolveMethod(input, init);
    if (SAFE_METHODS.has(method)) {
      return originalFetch(input, init);
    }

    const csrfToken = readCookieValue('csrf_token').trim();
    if (!csrfToken) {
      return originalFetch(input, init);
    }

    const requestUrl = resolveRequestUrl(input);
    if (!requestUrl || !isApiRequest(requestUrl)) {
      return originalFetch(input, init);
    }

    const headers = new Headers(
      input instanceof Request ? input.headers : undefined,
    );

    if (init?.headers) {
      const initHeaders = new Headers(init.headers);
      initHeaders.forEach((value, key) => headers.set(key, value));
    }

    if (!headers.has('X-CSRF-Token') && !headers.has('x-csrf-token')) {
      headers.set('X-CSRF-Token', csrfToken);
    }

    if (input instanceof Request) {
      const patchedRequest = new Request(input, {
        ...init,
        headers,
      });

      return originalFetch(patchedRequest);
    }

    return originalFetch(input, {
      ...init,
      headers,
    });
  };

  markerHost[CSRF_INSTALL_KEY] = true;
}
