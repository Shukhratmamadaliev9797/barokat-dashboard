import { Navigate, Route, Routes } from 'react-router-dom';
import { SuppliersPage } from './pages/suppliers';
import { SupplierCreatePage } from './pages/suppliers/create';
import { SupplierDetailPage } from './pages/suppliers/details';
import { SupplierDiscountsPage } from './pages/supplier-discounts';
import { SupplierDiscountCreatePage } from './pages/supplier-discounts/create';
import { SupplierDiscountDetailPage } from './pages/supplier-discounts/details';
import { SupplierReturnsPage } from './pages/supplier-returns';
import { SupplierReturnCreatePage } from './pages/supplier-returns/create';
import { SupplierReturnDetailPage } from './pages/supplier-returns/details';
import { SupplierReturnEditPage } from './pages/supplier-returns/edit';
import { SupplierAktSverkaPage } from './pages/supplier-akt-sverka';
import { SupplierAktSverkaDetailPage } from './pages/supplier-akt-sverka/details';
import { SupplierIncomingPaymentsPage } from './pages/supplier-payments/incoming';
import { SupplierOutgoingPaymentsPage } from './pages/supplier-payments/outgoing';
import { IncomingPage } from './pages/incoming';
import { InventoryIncomingCreatePage } from './pages/incoming/create';
import { InventoryIncomingDetailPage } from './pages/incoming/details';
import { InventoryIncomingEditPage } from './pages/incoming/edit';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<SuppliersPage />} />
      <Route path="new" element={<SupplierCreatePage />} />
      <Route path=":id/edit" element={<SupplierCreatePage />} />
      <Route path=":id" element={<SupplierDetailPage />} />
      <Route path="discounts" element={<SupplierDiscountsPage />} />
      <Route path="discounts/new" element={<SupplierDiscountCreatePage />} />
      <Route
        path="discounts/:id/edit"
        element={<SupplierDiscountCreatePage />}
      />
      <Route path="discounts/:id" element={<SupplierDiscountDetailPage />} />
      <Route path="returns" element={<SupplierReturnsPage />} />
      <Route path="returns/new" element={<SupplierReturnCreatePage />} />
      <Route path="returns/:id/edit" element={<SupplierReturnEditPage />} />
      <Route path="returns/:id" element={<SupplierReturnDetailPage />} />
      <Route path="payments-in" element={<SupplierIncomingPaymentsPage />} />
      <Route path="payments-out" element={<SupplierOutgoingPaymentsPage />} />
      <Route
        path="payments"
        element={<Navigate to="/suppliers/payments-in" replace />}
      />
      <Route
        path="payments/new"
        element={<Navigate to="/suppliers/payments-out" replace />}
      />
      <Route path="akt-sverka" element={<SupplierAktSverkaPage />} />
      <Route path="akt-sverka/:id" element={<SupplierAktSverkaDetailPage />} />
      <Route path="incoming" element={<IncomingPage />} />
      <Route path="incoming/yangi" element={<InventoryIncomingCreatePage />} />
      <Route path="incoming/:id/edit" element={<InventoryIncomingEditPage />} />
      <Route path="incoming/:id" element={<InventoryIncomingDetailPage />} />
      <Route path="suppliers" element={<Navigate to="/suppliers" replace />} />
      <Route
        path="suppliers/new"
        element={<Navigate to="/suppliers/new" replace />}
      />
      <Route
        path="suppliers/:id"
        element={<Navigate to="/suppliers" replace />}
      />
      <Route
        path="suppliers/:id/edit"
        element={<Navigate to="/suppliers" replace />}
      />
      <Route
        path="suppliers/discounts"
        element={<Navigate to="/suppliers/discounts" replace />}
      />
      <Route
        path="suppliers/discounts/new"
        element={<Navigate to="/suppliers/discounts/new" replace />}
      />
      <Route
        path="suppliers/discounts/:id"
        element={<Navigate to="/suppliers/discounts" replace />}
      />
      <Route
        path="suppliers/discounts/:id/edit"
        element={<Navigate to="/suppliers/discounts" replace />}
      />
      <Route
        path="suppliers/returns"
        element={<Navigate to="/suppliers/returns" replace />}
      />
      <Route
        path="suppliers/returns/new"
        element={<Navigate to="/suppliers/returns/new" replace />}
      />
      <Route
        path="suppliers/returns/:id"
        element={<Navigate to="/suppliers/returns" replace />}
      />
      <Route
        path="suppliers/returns/:id/edit"
        element={<Navigate to="/suppliers/returns" replace />}
      />
      <Route
        path="suppliers/payments-in"
        element={<Navigate to="/suppliers/payments-in" replace />}
      />
      <Route
        path="suppliers/payments-out"
        element={<Navigate to="/suppliers/payments-out" replace />}
      />
      <Route
        path="suppliers/payments"
        element={<Navigate to="/suppliers/payments-in" replace />}
      />
      <Route
        path="suppliers/payments/new"
        element={<Navigate to="/suppliers/payments-out" replace />}
      />
      <Route path="*" element={<Navigate to="/suppliers" replace />} />
    </Routes>
  );
}

export default App;
