import { Navigate, Route, Routes } from 'react-router-dom';
import { ClientsPage } from './pages/clients';
import { ClientCreatePage } from './pages/clients/create';
import { ClientDetailPage } from './pages/clients/details';
import { CustomerAktSverkaPage } from './pages/customer-akt-sverka';
import { CustomerAktSverkaDetailPage } from './pages/customer-akt-sverka/details';
import { CustomerRefundsPage } from './pages/customer-refunds';
import { CustomerPaymentsPage } from './pages/customer-payments';
import { CustomerTurnoverPage } from './pages/customer-turnover';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="clients" replace />} />
      <Route path="clients" element={<ClientsPage />} />
      <Route path="clients/new" element={<ClientCreatePage />} />
      <Route path="clients/:id/edit" element={<ClientCreatePage />} />
      <Route path="clients/:id" element={<ClientDetailPage />} />
      <Route path="customer-akt-sverka" element={<CustomerAktSverkaPage />} />
      <Route
        path="customer-akt-sverka/:id"
        element={<CustomerAktSverkaDetailPage />}
      />
      <Route path="customer-refunds" element={<CustomerRefundsPage />} />
      <Route path="customer-payments" element={<CustomerPaymentsPage />} />
      <Route path="customer-turnover" element={<CustomerTurnoverPage />} />
    </Routes>
  );
}

export default App;
