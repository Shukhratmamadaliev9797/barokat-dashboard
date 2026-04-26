import type { AppResources } from '@frontend-nx2/i18n';
import en from './locales/en.json';
import ru from './locales/ru.json';
import uzLatn from './locales/uz-Latn.json';
import uzCyrl from './locales/uz-Cyrl.json';

export const mainWarehouseResources: AppResources = {
  'uz-Latn': uzLatn.app,
  'uz-Cyrl': uzCyrl.app,
  ru: ru.app,
  en: en.app,
};
