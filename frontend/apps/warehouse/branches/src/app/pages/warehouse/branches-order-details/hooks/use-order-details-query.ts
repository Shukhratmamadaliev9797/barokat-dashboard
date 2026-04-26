import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

type UseOrderDetailsQueryResult = {
  isCreateMode: boolean;
  requestIdFromPath: number | null;
  requestIdFromQuery: number | null;
  branchIdFromQuery: number | null;
  activeRequestId: number | null;
  isPrefillMode: boolean;
};

export function useOrderDetailsQuery(orderId: string | undefined): UseOrderDetailsQueryResult {
  const [searchParams] = useSearchParams();

  const isCreateMode = orderId === 'yangi';
  const requestIdFromPath = useMemo(() => {
    const parsed = Number(orderId);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }, [orderId]);

  const requestIdFromQuery = useMemo(() => {
    const parsed = Number(searchParams.get('requestId'));
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }, [searchParams]);

  const branchIdFromQuery = useMemo(() => {
    const parsed = Number(searchParams.get('branchId'));
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }, [searchParams]);

  const activeRequestId = isCreateMode ? requestIdFromQuery : requestIdFromPath;

  return {
    isCreateMode,
    requestIdFromPath,
    requestIdFromQuery,
    branchIdFromQuery,
    activeRequestId,
    isPrefillMode: isCreateMode && requestIdFromQuery !== null,
  };
}
