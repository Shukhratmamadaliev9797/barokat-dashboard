import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import * as ReactDOM from 'react-dom/client';
import { installCsrfFetchInterceptor } from '@frontend-nx2/api';
import App from './app/app';
import { initI18n } from '@frontend-nx2/i18n';
import { suppliersResources } from './i18n';
import './styles.css';

installCsrfFetchInterceptor();

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

initI18n(suppliersResources, {
  defaultLocale: 'uz-Latn',
  fallbackLocale: 'en',
});

root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
