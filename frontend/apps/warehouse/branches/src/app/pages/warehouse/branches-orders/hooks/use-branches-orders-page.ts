import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchBranchReplenishmentRequests,
  fetchBranches,
} from '../../../../services/branches.api';
import { type OrderStatusTab } from '../data';
import { type RequestOrderRow, TAB_TO_REQUEST_STATUS } from '../types';

function toSafeNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

export function useBranchesOrdersPage(activeTab: OrderStatusTab) {
  const [branchIdFilter, setBranchIdFilter] = useState('');
  const [requestTypeFilter, setRequestTypeFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [rows, setRows] = useState<RequestOrderRow[]>([]);
  const [reloadTick, setReloadTick] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [partialWarning, setPartialWarning] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadRequests = async () => {
      setLoading(true);
      setLoadError(null);
      setPartialWarning('');
      try {
        const branches = await fetchBranches();
        const status = TAB_TO_REQUEST_STATUS[activeTab];
        const settled = await Promise.allSettled(
          branches.map(async (branch) => {
            const requests = await fetchBranchReplenishmentRequests(
              branch.id,
              status,
            );
            return requests.map<RequestOrderRow>((item) => ({
              requestType:
                item.originType === 'warehouse_direct_sale'
                  ? 'warehouse_direct_sale'
                  : 'branch_request',
              requestTypeLabel:
                item.originType === 'warehouse_direct_sale'
                  ? "Ombor to'g'ridan to'g'ri"
                  : "Branch so'rovi",
              productTypesCount: new Set(
                (item.lines ?? []).map((line) => line.bookVariantId),
              ).size,
              totalQuantity: (item.lines ?? []).reduce((sum, line) => {
                const qty = toSafeNumber(
                  line.fulfilledQuantity ??
                    line.approvedQuantity ??
                    line.requestedQuantity,
                );
                return sum + qty;
              }, 0),
              totalAmount: (item.lines ?? []).reduce((sum, line) => {
                const qty = toSafeNumber(
                  line.fulfilledQuantity ??
                    line.approvedQuantity ??
                    line.requestedQuantity,
                );
                const unitPrice = toSafeNumber(
                  line.transferUnitPrice ?? line.warehouseUnitCost ?? 0,
                );
                return sum + qty * unitPrice;
              }, 0),
              requestId: item.id,
              branchId: branch.id,
              documentNumber: item.requestNumber || String(item.id),
              createdAt: item.requestedAt,
              customer: branch.name,
              region: (branch.region ?? '').trim(),
              district: (branch.city ?? '').trim(),
            }));
          }),
        );

        if (!mounted) return;

        const mappedRows = settled
          .filter(
            (item): item is PromiseFulfilledResult<RequestOrderRow[]> =>
              item.status === 'fulfilled',
          )
          .flatMap((item) => item.value);

        const failedCount = settled.filter(
          (item) => item.status === 'rejected',
        ).length;
        if (failedCount > 0 && mappedRows.length === 0) {
          setLoadError({
            type: 'unknown',
            message: "Buyurtmalarni yuklab bo'lmadi",
          });
        } else if (failedCount > 0) {
          setPartialWarning("Ba'zi filliallardan buyurtmalar yuklanmadi");
        }

        setRows(mappedRows);
      } catch {
        if (!mounted) return;
        setRows([]);
        setLoadError({
          type: 'unknown',
          message: "Buyurtmalarni yuklab bo'lmadi",
        });
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void loadRequests();
    return () => {
      mounted = false;
    };
  }, [activeTab, reloadTick]);

  const branchOptions = useMemo(() => {
    const unique = new Map<number, string>();
    for (const row of rows) {
      if (!unique.has(row.branchId)) {
        unique.set(row.branchId, row.customer);
      }
    }
    return Array.from(unique.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name, 'uz'));
  }, [rows]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (branchIdFilter && String(row.branchId) !== branchIdFilter) {
        return false;
      }
      if (requestTypeFilter && row.requestType !== requestTypeFilter) {
        return false;
      }
      const rowDate = String(row.createdAt ?? '').slice(0, 10);
      if (fromDate && rowDate && rowDate < fromDate) return false;
      if (toDate && rowDate && rowDate > toDate) return false;
      if ((fromDate || toDate) && !rowDate) return false;
      return true;
    });
  }, [branchIdFilter, fromDate, requestTypeFilter, rows, toDate]);

  const reload = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  return {
    branchIdFilter,
    setBranchIdFilter,
    requestTypeFilter,
    setRequestTypeFilter,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    filteredRows,
    loading,
    loadError,
    partialWarning,
    branchOptions,
    reload,
    retryLoad: reload,
  };
}
