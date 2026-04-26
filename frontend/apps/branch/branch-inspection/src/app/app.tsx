import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from '@frontend-nx2/ui';
import { InventoryPage } from './pages';
import { InventoryCreatePage } from './pages/create';
import { InventoryDetailsPage } from './pages/details';

export function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="inventory/yangi" element={<InventoryCreatePage />} />
        <Route path="inventory/:id" element={<InventoryDetailsPage />} />

        <Route
          path="/branch/inspection"
          element={<Navigate to="/branch/inspection/inventory" replace />}
        />
        <Route path="/branch/inspection/inventory" element={<InventoryPage />} />
        <Route
          path="/branch/inspection/inventory/yangi"
          element={<InventoryCreatePage />}
        />
        <Route
          path="/branch/inspection/inventory/:id"
          element={<InventoryDetailsPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/branch/inspection/inventory" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
