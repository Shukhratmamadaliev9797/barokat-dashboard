import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from '@frontend-nx2/ui';
import { InventoryPage } from './pages/inventory';
import { InventoryCreatePage } from './pages/inventory/create';
import { InventoryDetailsPage } from './pages/inventory/details';
import { CashFlowPage } from './pages/cash-flow';
import { CashFlowCreatePage } from './pages/cash-flow-create';
import { CashbookPage } from './pages/cashbook';

export function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="incoming" element={<Navigate to="/suppliers/incoming" replace />} />
        <Route
          path="incoming/yangi"
          element={<Navigate to="/suppliers/incoming/yangi" replace />}
        />
        <Route path="incoming/:id" element={<Navigate to="/suppliers/incoming" replace />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route
          path="inventory-audit"
          element={<Navigate to="/main-warehouse/inspection/inventory" replace />}
        />
        <Route path="inventory/yangi" element={<InventoryCreatePage />} />
        <Route path="inventory/:id" element={<InventoryDetailsPage />} />
        <Route path="payments/cash-flow" element={<CashFlowPage />} />
        <Route path="payments/cash-flow/new" element={<CashFlowCreatePage />} />
        <Route path="payments/cash-flow/:id/edit" element={<CashFlowCreatePage />} />
        <Route path="reports/cash-flow" element={<CashFlowPage mode="reports" />} />
        <Route
          path="reports/cash-flow/new"
          element={<CashFlowCreatePage mode="reports" />}
        />
        <Route
          path="reports/cash-flow/:id/edit"
          element={<CashFlowCreatePage mode="reports" />}
        />
        <Route
          path="reports/sales"
          element={<CashbookPage />}
        />
        <Route path="reports/cashbook" element={<CashbookPage />} />
        <Route path="reports/*" element={<CashbookPage />} />
        <Route
          path="customer-returns"
          element={<Navigate to="/pos/customer-returns" replace />}
        />

        <Route
          path="/main-warehouse/inspection"
          element={<Navigate to="/main-warehouse/inspection/inventory" replace />}
        />
        <Route
          path="/main-warehouse/inspection/incoming"
          element={<Navigate to="/suppliers/incoming" replace />}
        />
        <Route
          path="/main-warehouse/inspection/incoming/yangi"
          element={<Navigate to="/suppliers/incoming/yangi" replace />}
        />
        <Route
          path="/main-warehouse/inspection/incoming/:id"
          element={<Navigate to="/suppliers/incoming" replace />}
        />
        <Route
          path="/main-warehouse/inspection/inventory"
          element={<InventoryPage />}
        />
        <Route
          path="/main-warehouse/inspection/inventory-audit"
          element={<Navigate to="/main-warehouse/inspection/inventory" replace />}
        />
        <Route
          path="/main-warehouse/inspection/inventory/yangi"
          element={<InventoryCreatePage />}
        />
        <Route
          path="/main-warehouse/inspection/inventory/:id"
          element={<InventoryDetailsPage />}
        />
        <Route
          path="/main-warehouse/inspection/customer-returns"
          element={<Navigate to="/pos/customer-returns" replace />}
        />
        <Route
          path="/main-warehouse/inspection/payments/cash-flow"
          element={<CashFlowPage />}
        />
        <Route
          path="/main-warehouse/inspection/payments/cash-flow/new"
          element={<CashFlowCreatePage />}
        />
        <Route
          path="/main-warehouse/inspection/payments/cash-flow/:id/edit"
          element={<CashFlowCreatePage />}
        />
        <Route
          path="/main-warehouse/reports/cash-flow"
          element={<CashFlowPage mode="reports" />}
        />
        <Route
          path="/main-warehouse/reports/cash-flow/new"
          element={<CashFlowCreatePage mode="reports" />}
        />
        <Route
          path="/main-warehouse/reports/cash-flow/:id/edit"
          element={<CashFlowCreatePage mode="reports" />}
        />
        <Route
          path="/main-warehouse/reports/sales"
          element={<CashbookPage />}
        />
        <Route
          path="/main-warehouse/reports/cashbook"
          element={<CashbookPage />}
        />
        <Route
          path="/main-warehouse/reports/*"
          element={<CashbookPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/main-warehouse/inspection/inventory" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
