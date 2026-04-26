import { Route, Routes } from 'react-router-dom';
import { BranchesInventoryPage } from './pages/branch/branches-inventory';
import { BranchesInventoryDetailPage } from './pages/branch/branches-inventory-detail';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<BranchesInventoryPage />} />
      <Route path="/:id" element={<BranchesInventoryDetailPage />} />
    </Routes>
  );
}

export default App;
