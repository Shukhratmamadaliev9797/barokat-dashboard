import i18next, { type Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';
import sharedEn from './locales/en.json' with { type: 'json' };
import sharedRu from './locales/ru.json' with { type: 'json' };
import sharedUzLatn from './locales/uz-Latn.json' with { type: 'json' };
import sharedUzCyrl from './locales/uz-Cyrl.json' with { type: 'json' };

export const SUPPORTED_LOCALES = ['uz-Latn', 'uz-Cyrl', 'ru', 'en'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

type AppLocaleResources = {
  [key in SupportedLocale]: Record<string, unknown>;
};

const sharedResources: AppLocaleResources = {
  'uz-Latn': sharedUzLatn.common,
  'uz-Cyrl': sharedUzCyrl.common,
  ru: sharedRu.common,
  en: sharedEn.common,
};

export type AppResources = AppLocaleResources;

const LOCALE_STORAGE_KEY = 'smart-city-locale';
const LOCALE_COOKIE_KEY = 'smart-city-locale';
let syncInitialized = false;

function readCookie(name: string) {
  if (typeof document === 'undefined') {
    return null;
  }
  const match = document.cookie.match(
    new RegExp(
      `(?:^|; )${name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}=([^;]*)`,
    ),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookie(name: string, value: string) {
  if (typeof document === 'undefined') {
    return;
  }
  const encoded = encodeURIComponent(value);
  document.cookie = `${name}=${encoded}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function initI18n(
  appResources: AppResources,
  options?: {
    defaultLocale?: SupportedLocale;
    fallbackLocale?: SupportedLocale;
  },
) {
  const storage =
    typeof window !== 'undefined' ? window.localStorage : undefined;
  const storedLocale = (() => {
    const cookieValue = readCookie(LOCALE_COOKIE_KEY);
    if (
      cookieValue &&
      SUPPORTED_LOCALES.includes(cookieValue as SupportedLocale)
    ) {
      return cookieValue as SupportedLocale;
    }
    if (storage) {
      const value = storage.getItem(LOCALE_STORAGE_KEY);
      if (value && SUPPORTED_LOCALES.includes(value as SupportedLocale)) {
        return value as SupportedLocale;
      }
    }
    return null;
  })();

  const defaultLocale = storedLocale ?? options?.defaultLocale ?? 'uz-Latn';
  const fallbackLocale = options?.fallbackLocale ?? 'en';

  const resources: Resource = {
    'uz-Latn': {
      translation: {
        common: sharedResources['uz-Latn'],
        app: appResources['uz-Latn'],
      },
    },
    'uz-Cyrl': {
      translation: {
        common: sharedResources['uz-Cyrl'],
        app: appResources['uz-Cyrl'],
      },
    },
    ru: { translation: { common: sharedResources.ru, app: appResources.ru } },
    en: { translation: { common: sharedResources.en, app: appResources.en } },
  };

  if (!i18next.isInitialized) {
    i18next.use(initReactI18next).init({
      resources,
      lng: defaultLocale,
      fallbackLng: fallbackLocale,
      defaultNS: 'translation',
      interpolation: { escapeValue: false },
      returnNull: false,
      returnEmptyString: false,
    });
  } else {
    const resourceEntries = Object.entries(resources) as Array<
      [string, Record<string, Record<string, unknown>>]
    >;
    resourceEntries.forEach(([lng, namespaces]) => {
      Object.entries(namespaces).forEach(([ns, value]) => {
        i18next.addResourceBundle(
          lng,
          ns,
          value as Record<string, unknown>,
          true,
          true,
        );
      });
    });
  }

  if (typeof window !== 'undefined' && !syncInitialized) {
    syncInitialized = true;
    i18next.on('languageChanged', (lng) => {
      if (SUPPORTED_LOCALES.includes(lng as SupportedLocale)) {
        if (storage) {
          storage.setItem(LOCALE_STORAGE_KEY, lng);
        }
        writeCookie(LOCALE_COOKIE_KEY, lng);
      }
    });

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== LOCALE_STORAGE_KEY || !event.newValue) {
        return;
      }
      if (SUPPORTED_LOCALES.includes(event.newValue as SupportedLocale)) {
        if (i18next.language !== event.newValue) {
          i18next.changeLanguage(event.newValue);
        }
      }
    };

    window.addEventListener('storage', handleStorage);

    setInterval(() => {
      const cookieValue = readCookie(LOCALE_COOKIE_KEY);
      if (
        !cookieValue ||
        !SUPPORTED_LOCALES.includes(cookieValue as SupportedLocale)
      ) {
        return;
      }
      if (i18next.language !== cookieValue) {
        i18next.changeLanguage(cookieValue);
      }
    }, 1000);
  }

  return i18next;
}

export { i18next };
export { useTranslation, Trans } from 'react-i18next';
