import App from './app';
import { initI18n } from '@frontend-nx2/i18n';
import { onlineShopResources } from '../i18n';

initI18n(onlineShopResources, {
  defaultLocale: 'uz-Latn',
  fallbackLocale: 'en',
});

export default function RemoteEntry() {
  return <App />;
}
