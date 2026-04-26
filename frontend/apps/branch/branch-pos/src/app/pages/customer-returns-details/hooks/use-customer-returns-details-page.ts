import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchConfirmedReturnedTotalBySaleId, fetchSaleDocumentById } from '../services';
import type { SaleDocumentDetails } from '../types';

export function useCustomerReturnsDetailsPage() {
  const params = useParams<{ id: string }>();
  const saleId = useMemo(() => Number(params.id ?? 0), [params.id]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SaleDocumentDetails | null>(null);
  const [returnedTotal, setReturnedTotal] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (!Number.isInteger(saleId) || saleId <= 0) {
        setError('Savdo ID noto`g`ri');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const [doc, total] = await Promise.all([
          fetchSaleDocumentById(saleId),
          fetchConfirmedReturnedTotalBySaleId(saleId),
        ]);
        if (cancelled) return;
        setData(doc);
        setReturnedTotal(total);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Qaytarish detali yuklanmadi');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [saleId]);

  return { data, error, loading, returnedTotal };
}
