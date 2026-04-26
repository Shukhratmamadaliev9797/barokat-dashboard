import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

type BranchesOrderCreateMode = {
  isEditMode: boolean;
  editRequestId: number | null;
};

export function useBranchesOrderCreateMode(): BranchesOrderCreateMode {
  const { orderId } = useParams<{ orderId?: string }>();
  const [searchParams] = useSearchParams();

  const editRequestId = useMemo(() => {
    const fromRoute = Number(orderId ?? 0);
    if (Number.isInteger(fromRoute) && fromRoute > 0) return fromRoute;

    const raw = searchParams.get('editRequestId');
    const parsed = Number(raw ?? 0);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }, [orderId, searchParams]);

  return {
    isEditMode: editRequestId !== null,
    editRequestId,
  };
}
