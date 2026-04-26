import { Navigate, useParams } from 'react-router-dom';
import { BranchesOrderCreatePage } from '../branches-order-create';

export function BranchesOrderEditPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const editId = Number(orderId ?? 0);

  if (!Number.isInteger(editId) || editId <= 0) {
    return <Navigate to="/main-warehouse/branches/orders" replace />;
  }

  return <BranchesOrderCreatePage key={`branch-order-edit-${editId}`} />;
}

