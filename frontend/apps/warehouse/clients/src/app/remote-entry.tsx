import { initI18n } from '@frontend-nx2/i18n';
import App from './app';
import { clientsResources } from '../i18n';

initI18n(clientsResources, { defaultLocale: 'uz-Latn', fallbackLocale: 'en' });

export default function RemoteEntry() {
  return <App />;
}
