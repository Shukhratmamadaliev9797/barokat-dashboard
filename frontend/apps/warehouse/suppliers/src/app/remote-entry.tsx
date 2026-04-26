import { initI18n } from '@frontend-nx2/i18n';
import App from './app';
import { suppliersResources } from '../i18n';

initI18n(suppliersResources, {
  defaultLocale: 'uz-Latn',
  fallbackLocale: 'en',
});

export default function RemoteEntry() {
  return <App />;
}
