import { useMemo } from 'react';
import { useParams } from 'react-router-dom';

export function useIncomingCreateRouteParams() {
  const routeParams = useParams<{ id?: string }>();
  const editReceiptId = useMemo(() => Number(routeParams.id ?? 0), [routeParams.id]);

  return {
    editReceiptId,
    isEditMode: editReceiptId > 0,
  };
}
