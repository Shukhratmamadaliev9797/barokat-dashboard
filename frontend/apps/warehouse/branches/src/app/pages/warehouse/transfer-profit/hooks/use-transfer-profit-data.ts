import { useEffect, useState } from 'react';
import { fetchBranches, type BranchItem } from '../../../../services/branches.api';
import type { TransferProfitApiRow, TransferProfitRow } from '../types';
import { asNumber, gatewayApiBase } from '../utils';

export function useTransferProfitData() {
  const [rows, setRows] = useState<TransferProfitRow[]>([]);
  const [branches, setBranches] = useState<Array<{ id: number; name: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [branchId, setBranchId] = useState<number | 'all' | ''>('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    let cancelled = false;
    const loadBranches = async () => {
      try {
        const branchRows = await fetchBranches().catch(() => [] as BranchItem[]);
        if (cancelled) return;
        setBranches(
          branchRows.map((item) => ({
            id: item.id,
            name: String(item.name ?? '').trim() || `Fillial #${item.id}`,
          })),
        );
      } catch {
        if (!cancelled) setBranches([]);
      }
    };
    void loadBranches();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadRows = async () => {
      if (branchId === '') {
        setRows([]);
        setLoading(false);
        setError('');
        return;
      }

      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (branchId !== 'all') params.set('branchId', String(branchId));
        if (dateFrom) params.set('dateFrom', dateFrom);
        if (dateTo) params.set('dateTo', dateTo);

        const response = await fetch(
          `${gatewayApiBase()}/replenishment-requests/transfer-profit-snapshots?${params.toString()}`,
          { credentials: 'include' },
        );
        if (!response.ok) {
          throw new Error('Transfer profit fetch failed');
        }

        const payload = (await response.json().catch(() => [])) as TransferProfitApiRow[];
        if (cancelled) return;

        const mapped = (Array.isArray(payload) ? payload : []).map((item) => ({
          id: String(item.id),
          requestId: asNumber(item.requestId),
          branchId: asNumber(item.branchId),
          transferDate: String(item.transferDate ?? ''),
          productName:
            String(item.productName ?? '').trim() ||
            `Variant #${asNumber(item.bookVariantId)}`,
          quantity: asNumber(item.quantity),
          warehouseUnitCost: asNumber(item.warehouseUnitCost),
          branchUnitPrice: asNumber(item.branchUnitSalePrice),
          totalProfit: asNumber(item.transferProfit),
        }));

        setRows(mapped);
      } catch {
        if (!cancelled) {
          setRows([]);
          setError("O'tkazma foydasi ma'lumotini yuklab bo'lmadi");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadRows();
    return () => {
      cancelled = true;
    };
  }, [branchId, dateFrom, dateTo]);

  return {
    rows,
    branches,
    loading,
    error,
    branchId,
    dateFrom,
    dateTo,
    setBranchId,
    setDateFrom,
    setDateTo,
  };
}
