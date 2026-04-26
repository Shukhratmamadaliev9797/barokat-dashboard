import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import * as ReactDOM from 'react-dom/client';
import { installCsrfFetchInterceptor } from '@frontend-nx2/api';
import { initI18n } from '@frontend-nx2/i18n';
import App from './app/app';
import { onlineShopResources } from './i18n';

installCsrfFetchInterceptor();
initI18n(onlineShopResources, {
  defaultLocale: 'uz-Latn',
  fallbackLocale: 'en',
});

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
