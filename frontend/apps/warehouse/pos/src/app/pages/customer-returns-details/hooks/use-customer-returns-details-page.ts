import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCustomerReturnDetailsData } from '../services/customer-returns-details.api';
import type {
  SaleDocumentDetails,
  SaleReturnLineItem,
} from '../types/customer-returns-details.types';
import { buildSaleBreakdown } from '../utils/customer-returns-breakdown.utils';

export function useCustomerReturnsDetailsPage(saleId: number) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SaleDocumentDetails | null>(null);
  const [returnedTotal, setReturnedTotal] = useState(0);
  const [linkedReturnLines, setLinkedReturnLines] = useState<SaleReturnLineItem[]>(
    [],
  );

  const load = useCallback(async (): Promise<boolean> => {
    try {
      if (!Number.isInteger(saleId) || saleId <= 0) {
        setError('Savdo ID noto`g`ri');
        setLoading(false);
        return false;
      }

      setLoading(true);
      setError(null);
      setReturnedTotal(0);
      setLinkedReturnLines([]);

      const result = await fetchCustomerReturnDetailsData(saleId);
      setData(result.data);
      setReturnedTotal(result.returnedTotal);
      setLinkedReturnLines(result.linkedReturnLines);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Qaytarish detali yuklanmadi');
      return false;
    } finally {
      setLoading(false);
    }
  }, [saleId]);

  useEffect(() => {
    void load();
  }, [load]);

  const { returnedProductRows, remainingProductRows } = useMemo(
    () => buildSaleBreakdown(data, linkedReturnLines),
    [data, linkedReturnLines],
  );

  const remainingTotal = useMemo(
    () => Math.max(0, Number(data?.grandTotal ?? 0) - Number(returnedTotal ?? 0)),
    [data?.grandTotal, returnedTotal],
  );

  return {
    loading,
    error,
    data,
    returnedTotal,
    returnedProductRows,
    remainingProductRows,
    remainingTotal,
    isPartialReturn: data?.status === 'returned_partial',
    reload: load,
  };
}
