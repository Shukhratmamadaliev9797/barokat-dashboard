import { Navigate, Route, Routes } from 'react-router-dom';
import { SystemUsersPage } from './pages/system/users';
import { SystemUsersCreatePage } from './pages/system/users/create';
import { SystemUserEditPage } from './pages/system/users/edit';
import { SystemUserDetailsPage } from './pages/system/users/details';
import { SystemUserLogsPage } from './pages/system/users/logs';
import { SystemRolesPage } from './pages/system/roles';
import { SystemRoleCreatePage } from './pages/system/roles/create';
import { SystemRoleDetailPage } from './pages/system/roles/details';
import { SystemAdvancePaymentPage } from './pages/system/advance-payment';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route path="users" element={<SystemUsersPage />} />
      <Route path="users/create" element={<SystemUsersCreatePage />} />
      <Route path="users/:id" element={<SystemUserDetailsPage />} />
      <Route path="users/:id/logs" element={<SystemUserLogsPage />} />
      <Route path="users/:id/edit" element={<SystemUserEditPage />} />

      <Route path="roles" element={<SystemRolesPage />} />
      <Route path="roles/create" element={<SystemRoleCreatePage />} />
      <Route path="roles/:id" element={<SystemRoleDetailPage />} />
      <Route path="advance-payment" element={<SystemAdvancePaymentPage />} />
      <Route
        path="worker-payments"
        element={<Navigate to="/workers/advance-payment" replace />}
      />
    </Routes>
  );
}

export default App;
