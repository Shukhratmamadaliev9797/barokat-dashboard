import { Navigate, useParams } from 'react-router-dom';
import { InventoryIncomingCreatePage } from '../create';

export function InventoryIncomingEditPage() {
  const { id } = useParams();
  const editId = Number(id ?? 0);

  if (!Number.isInteger(editId) || editId <= 0) {
    return <Navigate to="/suppliers/incoming" replace />;
  }

  // Reuse shared form, but this route is a dedicated edit page.
  return <InventoryIncomingCreatePage key={`incoming-edit-${editId}`} />;
}

