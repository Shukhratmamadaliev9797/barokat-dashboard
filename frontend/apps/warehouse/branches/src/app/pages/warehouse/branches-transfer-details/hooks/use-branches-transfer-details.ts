import { useEffect, useMemo, useState } from 'react';
import {
  cancelBranchWarehouseTransfer,
  fetchBranchWarehouseTransferById,
  type BranchWarehouseTransferItem,
} from '../../../../services/branches.api';
import type { BranchTransferLineRow } from '../types';

export function useBranchesTransferDetails(params: {
  id: number;
  branchId: number;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}) {
  const { id, branchId, onSuccess, onError } = params;
  const [item, setItem] = useState<BranchWarehouseTransferItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    if (!Number.isInteger(id) || id <= 0) {
      setError("O'tkazma ID noto'g'ri");
      return;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchBranchWarehouseTransferById(id, branchId);
        if (!cancelled) setItem(data);
      } catch (err) {
        if (cancelled) return;
        setItem(null);
        setError(
          err instanceof Error
            ? err.message
            : "O'tkazma ma'lumotini yuklab bo'lmadi",
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [id, branchId, reloadTick]);

  const rows = useMemo<BranchTransferLineRow[]>(
    () =>
      (item?.lines ?? []).map((line, index) => ({
        ...line,
        rowIndex: index + 1,
      })),
    [item],
  );

  const productTypesCount = new Set(rows.map((line) => line.bookVariantId)).size;
  const totalQuantity = rows.reduce(
    (sum, line) => sum + Number(line.quantity ?? 0),
    0,
  );
  const totalAmount = rows.reduce(
    (sum, line) => sum + Number(line.lineTotalIncoming ?? 0),
    0,
  );

  const confirmCancel = async () => {
    if (!item) return;
    setStatusUpdating(true);
    try {
      await cancelBranchWarehouseTransfer(item.id);
      const refreshed = await fetchBranchWarehouseTransferById(item.id, branchId);
      setItem(refreshed);
      onSuccess("O'tkazma bekor qilindi");
      setConfirmCancelOpen(false);
    } catch (err) {
      onError(err instanceof Error ? err.message : "O'tkazmani bekor qilib bo'lmadi");
    } finally {
      setStatusUpdating(false);
    }
  };

  return {
    item,
    loading,
    error,
    rows,
    productTypesCount,
    totalQuantity,
    totalAmount,
    confirmCancelOpen,
    setConfirmCancelOpen,
    statusUpdating,
    confirmCancel,
    retryLoad: () => setReloadTick((prev) => prev + 1),
  };
}
