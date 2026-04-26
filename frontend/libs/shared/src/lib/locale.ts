const LOCALE_STORAGE_KEY = 'smart-city-locale';
const LOCALE_COOKIE_KEY = 'smart-city-locale';

export const SUPPORTED_LOCALES = ['uz-Latn', 'uz-Cyrl', 'ru', 'en'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

function readCookie(name: string): string | null {
  const doc = (globalThis as { document?: { cookie?: string } }).document;
  if (!doc?.cookie) {
    return null;
  }
  const match = doc.cookie.match(
    new RegExp(
      `(?:^|; )${name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}=([^;]*)`,
    ),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

export function readPreferredLocale(): SupportedLocale | null {
  const cookieValue = readCookie(LOCALE_COOKIE_KEY);
  if (
    cookieValue &&
    SUPPORTED_LOCALES.includes(cookieValue as SupportedLocale)
  ) {
    return cookieValue as SupportedLocale;
  }

  const storage = (
    globalThis as {
      localStorage?: { getItem: (key: string) => string | null };
    }
  ).localStorage;
  if (!storage) {
    return null;
  }

  const value = storage.getItem(LOCALE_STORAGE_KEY);
  if (value && SUPPORTED_LOCALES.includes(value as SupportedLocale)) {
    return value as SupportedLocale;
  }

  return null;
}
