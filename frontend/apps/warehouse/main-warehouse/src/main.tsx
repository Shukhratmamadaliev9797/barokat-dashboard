import React from 'react';
import ReactDOM from 'react-dom/client';
import { installCsrfFetchInterceptor } from '@frontend-nx2/api';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import App from './app/app';
import { persistor, store } from './store';
import { initI18n } from '@frontend-nx2/i18n';
import { mainWarehouseResources } from './i18n';
import './styles.css';

installCsrfFetchInterceptor();

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

initI18n(mainWarehouseResources, {
  defaultLocale: 'uz-Latn',
  fallbackLocale: 'en',
});

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <App />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>,
);
