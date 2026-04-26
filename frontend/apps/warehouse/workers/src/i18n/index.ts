import type { AppResources } from '@frontend-nx2/i18n';
import { workersEn } from './locales/en';
import { workersRu } from './locales/ru';
import { workersUzCyrl } from './locales/uz-cyrl';
import { workersUzLatn } from './locales/uz-latn';

export const workersResources: AppResources = {
  'uz-Latn': workersUzLatn,
  'uz-Cyrl': workersUzCyrl,
  ru: workersRu,
  en: workersEn,
};
