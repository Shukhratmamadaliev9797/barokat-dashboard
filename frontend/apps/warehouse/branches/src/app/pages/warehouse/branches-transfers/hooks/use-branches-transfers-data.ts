import { useEffect, useMemo, useState } from 'react';
import {
  fetchBranches,
  fetchBranchWarehouseTransfers,
} from '../../../../services/branches.api';
import type { TransferRow, TransferTab } from '../types';
import { TAB_TO_STATUS } from '../utils';

export function useBranchesTransfersData({
  activeTab,
  onWarning,
}: {
  activeTab: TransferTab;
  onWarning: (message: string) => void;
}) {
  const [branchIdFilter, setBranchIdFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [rows, setRows] = useState<TransferRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const branches = await fetchBranches();
        const status = TAB_TO_STATUS[activeTab];

        const settled = await Promise.allSettled(
          branches.map(async (branch) => {
            const docs = await fetchBranchWarehouseTransfers(branch.id, status);
            return docs.map<TransferRow>((doc) => {
              const lines = doc.lines ?? [];
              const totalQuantity = lines.reduce(
                (sum, line) => sum + Number(line.quantity ?? 0),
                0,
              );
              const totalAmount = lines.reduce(
                (sum, line) => sum + Number(line.lineTotalIncoming ?? 0),
                0,
              );

              return {
                transferId: doc.id,
                branchId: branch.id,
                createdAt: doc.createdAtWorkflow || doc.createdAt || '',
                customer: branch.name,
                productTypesCount: new Set(lines.map((line) => line.bookVariantId)).size,
                totalQuantity,
                totalAmount,
              };
            });
          }),
        );

        if (!mounted) return;

        const mapped = settled
          .filter(
            (item): item is PromiseFulfilledResult<TransferRow[]> =>
              item.status === 'fulfilled',
          )
          .flatMap((item) => item.value);

        const failedCount = settled.filter((item) => item.status === 'rejected').length;
        if (failedCount > 0 && mapped.length === 0) {
          setLoadError("O'tkazmalarni yuklab bo'lmadi. Qayta urinib ko'ring.");
        } else if (failedCount > 0) {
          onWarning("Ba'zi filliallardan o'tkazmalar yuklanmadi.");
        }

        setRows(mapped);
      } catch {
        if (!mounted) return;
        setRows([]);
        setLoadError("O'tkazmalarni yuklab bo'lmadi. Qayta urinib ko'ring.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [activeTab, onWarning, reloadTick]);

  const branchOptions = useMemo(() => {
    const unique = new Map<number, string>();
    for (const row of rows) {
      if (!unique.has(row.branchId)) unique.set(row.branchId, row.customer);
    }
    return Array.from(unique.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name, 'uz'));
  }, [rows]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (branchIdFilter && String(row.branchId) !== branchIdFilter) return false;
      const rowDate = String(row.createdAt ?? '').slice(0, 10);
      if (fromDate && rowDate && rowDate < fromDate) return false;
      if (toDate && rowDate && rowDate > toDate) return false;
      if ((fromDate || toDate) && !rowDate) return false;
      return true;
    });
  }, [branchIdFilter, fromDate, rows, toDate]);

  return {
    branchIdFilter,
    setBranchIdFilter,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    rows,
    setRows,
    loading,
    loadError,
    reload: () => setReloadTick((prev) => prev + 1),
    branchOptions,
    filteredRows,
  };
}
