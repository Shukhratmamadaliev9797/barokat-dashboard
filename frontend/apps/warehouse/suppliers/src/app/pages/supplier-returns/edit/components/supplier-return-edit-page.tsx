import { Navigate, useParams } from 'react-router-dom';
import { SupplierReturnCreatePage } from '../../create';

export function SupplierReturnEditPage() {
  const { id } = useParams();
  const editId = Number(id ?? 0);

  if (!Number.isInteger(editId) || editId <= 0) {
    return <Navigate to="/suppliers/returns" replace />;
  }

  return <SupplierReturnCreatePage key={`supplier-return-edit-${editId}`} />;
}
