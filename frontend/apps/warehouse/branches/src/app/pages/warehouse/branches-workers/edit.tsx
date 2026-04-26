import { Navigate, useParams } from 'react-router-dom';
import { BranchesWorkersCreatePage } from './create';

export function BranchesWorkersEditPage() {
  const { workerId } = useParams<{ workerId: string }>();
  const editId = Number(workerId ?? 0);

  if (!Number.isInteger(editId) || editId <= 0) {
    return <Navigate to="/main-warehouse/branches/workers" replace />;
  }

  return <BranchesWorkersCreatePage key={`branch-worker-edit-${editId}`} />;
}

