import '../types/request-locale';
import type { Request } from 'express';

export const SUPPORTED_LOCALES = ['uz-Latn', 'uz-Cyrl', 'ru', 'en'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const DEFAULT_LOCALE: SupportedLocale = 'uz-Latn';

const LOCALE_ALIASES: Record<string, SupportedLocale> = {
  uz: 'uz-Latn',
  'uz-uz': 'uz-Latn',
  'uz-latn': 'uz-Latn',
  'uz-cyrl': 'uz-Cyrl',
  ru: 'ru',
  'ru-ru': 'ru',
  en: 'en',
  'en-us': 'en',
  'en-gb': 'en',
};

const MESSAGES: Record<SupportedLocale, Record<string, string>> = {
  'uz-Latn': {
    'common.internalServerError': 'Ichki server xatosi',
    'common.requestFailed': "So'rov bajarilmadi",
    'auth.invalidCredentials': "Login yoki parol noto'g'ri",
    'auth.refreshTokenMissing': 'Refresh token topilmadi',
    'auth.tokenMissing': 'Sarlavhalarda token topilmadi',
    'auth.tokenEmpty': "Sarlavhada token bo'sh",
    'auth.tokenRequired': 'Token kerak',
    'auth.invalidToken': "Kirish tokeni noto'g'ri",
    'auth.userNotFound': 'Foydalanuvchi topilmadi yoki faol emas',
    'auth.logoutSuccess': 'Tizimdan chiqildi',
    'auth.refreshTokenRequired': 'Refresh token kerak',
    'auth.refreshTokenInvalid': "Refresh token noto'g'ri",
  },
  'uz-Cyrl': {
    'common.internalServerError': 'Ички сервер хатоси',
    'common.requestFailed': 'Сўров бажарилмади',
    'auth.invalidCredentials': 'Логин ёки парол нотўғри',
    'auth.refreshTokenMissing': 'Refresh токен топилмади',
    'auth.tokenMissing': 'Сарлавҳаларда токен топилмади',
    'auth.tokenEmpty': 'Сарлавҳада токен бўш',
    'auth.tokenRequired': 'Токен керак',
    'auth.invalidToken': 'Кириш токени нотўғри',
    'auth.userNotFound': 'Фойдаланувчи топилмади ёки фаол эмас',
    'auth.logoutSuccess': 'Тизимдан чиқилди',
    'auth.refreshTokenRequired': 'Refresh токен керак',
    'auth.refreshTokenInvalid': 'Refresh токен нотўғри',
  },
  ru: {
    'common.internalServerError': 'Внутренняя ошибка сервера',
    'common.requestFailed': 'Запрос не выполнен',
    'auth.invalidCredentials': 'Неверный логин или пароль',
    'auth.refreshTokenMissing': 'Refresh токен не найден',
    'auth.tokenMissing': 'Токен не найден в заголовках',
    'auth.tokenEmpty': 'Токен в заголовке пустой',
    'auth.tokenRequired': 'Требуется токен',
    'auth.invalidToken': 'Неверный токен доступа',
    'auth.userNotFound': 'Пользователь не найден или не активен',
    'auth.logoutSuccess': 'Вы вышли из системы',
    'auth.refreshTokenRequired': 'Требуется refresh токен',
    'auth.refreshTokenInvalid': 'Неверный refresh токен',
  },
  en: {
    'common.internalServerError': 'Internal server error',
    'common.requestFailed': 'Request failed',
    'auth.invalidCredentials': 'Invalid username or password',
    'auth.refreshTokenMissing': 'Refresh token not found',
    'auth.tokenMissing': 'Token not found in headers',
    'auth.tokenEmpty': 'Token in header is empty',
    'auth.tokenRequired': 'Token is required',
    'auth.invalidToken': 'Invalid access token',
    'auth.userNotFound': 'User not found or inactive',
    'auth.logoutSuccess': 'Logged out successfully',
    'auth.refreshTokenRequired': 'Refresh token is required',
    'auth.refreshTokenInvalid': 'Invalid refresh token',
  },
};

export function normalizeLocale(value?: string | string[]): SupportedLocale {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return DEFAULT_LOCALE;
  }

  const first = raw.split(',')[0]?.trim();
  if (!first) {
    return DEFAULT_LOCALE;
  }

  const tag = first.split(';')[0]?.trim().toLowerCase();
  if (!tag) {
    return DEFAULT_LOCALE;
  }

  const normalized = LOCALE_ALIASES[tag];
  if (normalized) {
    return normalized;
  }

  return DEFAULT_LOCALE;
}

export function setRequestLocale(request: Request, locale: SupportedLocale) {
  request.locale = locale;
}

export function getRequestLocale(request: Request): SupportedLocale {
  return request.locale ?? normalizeLocale(request.headers['accept-language']);
}

export function translateMessage(locale: SupportedLocale, key: string): string {
  const messages = MESSAGES[locale] ?? MESSAGES[DEFAULT_LOCALE];
  return messages[key] ?? key;
}
