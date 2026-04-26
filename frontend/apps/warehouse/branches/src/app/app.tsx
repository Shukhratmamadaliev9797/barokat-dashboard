import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { BranchesInfoPage } from './pages/warehouse/branches-info';
import { BranchesCreatePage } from './pages/warehouse/branches-create';
import { BranchesEditPage } from './pages/warehouse/branches-edit';
import { BranchesDetailsPage } from './pages/warehouse/branches-details';
import { BranchesInventoryPage } from './pages/branch/branches-inventory';
import { BranchesOrdersPage } from './pages/warehouse/branches-orders';
import { BranchesTransfersPage } from './pages/warehouse/branches-transfers';
import { BranchesTransferCreatePage } from './pages/warehouse/branches-transfer-create';
import { BranchesTransferDetailsPage } from './pages/warehouse/branches-transfer-details';
import { BranchesOrderDetailsPage } from './pages/warehouse/branches-order-details';
import { BranchesOrderCreatePage } from './pages/warehouse/branches-order-create';
import { BranchesOrderEditPage } from './pages/warehouse/branches-order-edit';
import { BranchesPaymentsPage } from './pages/warehouse/branches-payments';
import { BranchesBreadcrumbLayout } from './components/branches-breadcrumb-layout';
import { BranchInventoryOverviewPage } from './pages/warehouse/branch-inventory-overview';
import { BranchInventoryDetailsPage } from './pages/warehouse/branch-inventory-overview/details';

function BranchWorkersListRedirect() {
  return <Navigate to="/workers/users" replace />;
}

function BranchWorkersCreateRedirect() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const branchId = Number(params.get('branchId') ?? 0);
  const to =
    Number.isInteger(branchId) && branchId > 0
      ? `/workers/users/create?branchId=${branchId}`
      : '/workers/users/create';
  return <Navigate to={to} replace />;
}

function BranchWorkersEditRedirect() {
  const { workerId } = useParams<{ workerId: string }>();
  const id = Number(workerId ?? 0);
  const to =
    Number.isInteger(id) && id > 0 ? `/workers/users/${id}/edit` : '/workers/users';
  return <Navigate to={to} replace />;
}

export function App() {
  return (
    <Routes>
      <Route element={<BranchesBreadcrumbLayout />}>
        <Route path="/" element={<Navigate to="info" replace />} />
        <Route path="info" element={<BranchesInfoPage />} />
        <Route path="inventory" element={<BranchInventoryOverviewPage />} />
        <Route path="inventory/:id" element={<BranchInventoryDetailsPage />} />
        <Route
          path="branch-inventory"
          element={<BranchesInventoryPage />}
        />
        <Route path="info/:id" element={<BranchesDetailsPage />} />
        <Route path="create" element={<BranchesCreatePage />} />
        <Route path="edit/:id" element={<BranchesEditPage />} />
        <Route path="orders" element={<BranchesOrdersPage />} />
        <Route path="transfers" element={<BranchesTransfersPage />} />
        <Route path="transfers/new" element={<BranchesTransferCreatePage />} />
        <Route
          path="transfers/:transferId/edit"
          element={<BranchesTransferCreatePage />}
        />
        <Route
          path="transfers/:transferId"
          element={<BranchesTransferDetailsPage />}
        />
        <Route path="orders/new" element={<BranchesOrderCreatePage />} />
        <Route path="orders/:orderId/edit" element={<BranchesOrderEditPage />} />
        <Route
          path="orders/yangi"
          element={<Navigate to="/main-warehouse/branches/orders/new" replace />}
        />
        <Route path="orders/:orderId" element={<BranchesOrderDetailsPage />} />
        <Route path="payments" element={<BranchesPaymentsPage />} />
        <Route path="workers" element={<BranchWorkersListRedirect />} />
        <Route path="workers/create" element={<BranchWorkersCreateRedirect />} />
        <Route path="workers/:workerId/edit" element={<BranchWorkersEditRedirect />} />
        <Route path="*" element={<Navigate to="info" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
