import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from '@frontend-nx2/ui';
import { SystemExchangeRatesPage } from './pages/exchange-rates';
import { CheckTemplatePage } from './pages/check-template';

export function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<SystemExchangeRatesPage />} />
        <Route path="exchange-rates" element={<SystemExchangeRatesPage />} />
        <Route path="check-template" element={<CheckTemplatePage />} />
      </Routes>
    </>
  );
}

export default App;
