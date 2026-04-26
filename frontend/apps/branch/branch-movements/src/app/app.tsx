import { Route, Routes } from 'react-router-dom';
import { BranchReplenishmentRequestsPage } from './pages/branch/branch-replenishment-requests';
import { BranchReplenishmentRequestDetailsPage } from './pages/branch/branch-replenishment-request-details';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<BranchReplenishmentRequestsPage />} />
      <Route path="new" element={<BranchReplenishmentRequestsPage />} />
      <Route
        path=":requestId"
        element={<BranchReplenishmentRequestDetailsPage />}
      />
    </Routes>
  );
}

export default App;
