import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from '@frontend-nx2/ui';
import { SalesWindowPage } from './pages/sales-window';
import { SalesHistoryPage } from './pages/sales-history';
import { SalesHistoryDetailsPage } from './pages/sales-history-details';
import { CustomerReturnsPage } from './pages/customer-returns';
import { CustomerReturnsDetailsPage } from './pages/customer-returns-details';

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<SalesWindowPage />} />
        <Route path="sales-window" element={<SalesWindowPage />} />
        <Route path="sales-history" element={<SalesHistoryPage />} />
        <Route
          path="sales-history/:id"
          element={<SalesHistoryDetailsPage />}
        />
        <Route path="customer-returns" element={<CustomerReturnsPage />} />
        <Route
          path="customer-returns/:id"
          element={<CustomerReturnsDetailsPage />}
        />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
