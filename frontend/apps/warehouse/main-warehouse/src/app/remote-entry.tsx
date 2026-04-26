import App from './app';
import '../styles.css';
import { initI18n } from '@frontend-nx2/i18n';
import { mainWarehouseResources } from '../i18n';

initI18n(mainWarehouseResources, {
  defaultLocale: 'uz-Latn',
  fallbackLocale: 'en',
});

export default function RemoteEntry() {
  return <App />;
}
