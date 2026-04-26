import { useCallback, useState } from 'react';
import {
  archiveBranchWarehouseTransfer,
  cancelBranchWarehouseTransfer,
} from '../../../../services/branches.api';
import type { TransferConfirmAction, TransferRow } from '../types';

export function useBranchesTransfersActions({
  onReload,
  onSuccess,
  onError,
}: {
  onReload: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}) {
  const [pendingIds, setPendingIds] = useState<Set<number>>(() => new Set());
  const [confirmAction, setConfirmAction] = useState<TransferConfirmAction | null>(
    null,
  );

  const runRowAction = useCallback(
    async (row: TransferRow, type: 'cancel' | 'archive') => {
      setPendingIds((prev) => {
        const next = new Set(prev);
        next.add(row.transferId);
        return next;
      });

      try {
        if (type === 'cancel') {
          await cancelBranchWarehouseTransfer(row.transferId);
          onSuccess("O'tkazma bekor qilindi");
        } else {
          await archiveBranchWarehouseTransfer(row.transferId);
          onSuccess("O'tkazma arxivlandi");
        }
        onReload();
      } catch {
        onError(
          type === 'cancel'
            ? "O'tkazmani bekor qilib bo'lmadi. Qayta urinib ko'ring."
            : "O'tkazmani arxivlab bo'lmadi. Qayta urinib ko'ring.",
        );
      } finally {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(row.transferId);
          return next;
        });
      }
    },
    [onError, onReload, onSuccess],
  );

  return {
    pendingIds,
    confirmAction,
    setConfirmAction,
    runRowAction,
  };
}
