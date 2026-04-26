import { useEffect, useMemo, useState } from 'react';
import type { NetProfitApiRow, NetProfitRow } from '../types';
import { asNumber, gatewayApiBase, toYmdLocal } from '../utils';

export function useNetProfitData() {
  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => toYmdLocal(new Date()));
  const [productQ, setProductQ] = useState('');
  const [customerQ, setCustomerQ] = useState('');
  const [rows, setRows] = useState<NetProfitRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams({
          ...(dateFrom ? { dateFrom } : {}),
          ...(dateTo ? { dateTo } : {}),
        });
        if (productQ.trim()) params.set('productQ', productQ.trim());
        if (customerQ.trim()) params.set('customerQ', customerQ.trim());

        const response = await fetch(
          `${gatewayApiBase()}/pos/net-profit?${params.toString()}`,
          { credentials: 'include' },
        );
        if (!response.ok) throw new Error("Sof foyda ma'lumoti yuklanmadi");

        const payload = (await response.json().catch(() => [])) as NetProfitApiRow[];
        if (cancelled) return;
        setRows(
          (Array.isArray(payload) ? payload : []).map((item) => ({
            id: Number(item.id),
            date: item.saleDate,
            product:
              String(item.productName ?? '').trim() ||
              `Savdo #${item.saleDocumentId}`,
            quantity: asNumber(item.quantity),
            supplierPrice: asNumber(item.supplierUnitPrice),
            salePrice: asNumber(item.saleUnitPrice),
            profit: asNumber(item.profitAmount),
          })),
        );
      } catch {
        if (!cancelled) {
          setRows([]);
          setError("Sof foyda ma'lumoti yuklanmadi");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [dateFrom, dateTo, productQ, customerQ]);

  const totals = useMemo(
    () => ({
      totalProfit: rows.reduce((sum, row) => sum + row.profit, 0),
    }),
    [rows],
  );

  return {
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    productQ,
    setProductQ,
    customerQ,
    setCustomerQ,
    rows,
    loading,
    error,
    totals,
  };
}
