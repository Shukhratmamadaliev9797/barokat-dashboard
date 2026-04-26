import { useCallback, useRef, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  archiveBranchReplenishmentRequest,
  type BranchRequestStatus,
  updateBranchReplenishmentRequestStatus,
} from '../../../../services/branches.api';
import type { RequestOrderRow, StatusConfirmTarget } from '../types';

export function useBranchesOrdersActions(reload: () => void) {
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const [pendingRequestIds, setPendingRequestIds] = useState<Set<number>>(
    () => new Set(),
  );
  const [archiveTarget, setArchiveTarget] = useState<RequestOrderRow | null>(null);
  const [statusConfirmTarget, setStatusConfirmTarget] =
    useState<StatusConfirmTarget | null>(null);

  const runStatusAction = useCallback(
    async (row: RequestOrderRow, nextStatus: BranchRequestStatus) => {
      setPendingRequestIds((prev) => new Set(prev).add(row.requestId));

      try {
        await updateBranchReplenishmentRequestStatus(row.requestId, nextStatus);
        const successMessage =
          nextStatus === 'approved'
            ? "So'rov tasdiqlandi"
            : nextStatus === 'rejected'
              ? "So'rov rad etildi"
              : "So'rov bekor qilindi";
        toastRef.current.success(successMessage);
        reload();
      } catch (err) {
        console.error('BranchesOrdersPage: failed to update order status', err);
        toastRef.current.error("So'rov statusini yangilab bo'lmadi. Qayta urinib ko'ring.");
      } finally {
        setPendingRequestIds((prev) => {
          const next = new Set(prev);
          next.delete(row.requestId);
          return next;
        });
      }
    },
    [reload],
  );

  const handleApprove = useCallback((row: RequestOrderRow) => {
    setStatusConfirmTarget({
      row,
      nextStatus: 'approved',
      status: 'info',
      title: "So'rovni tasdiqlash",
      message: "Ushbu so'rovni tasdiqlamoqchimisiz?",
      confirmLabel: 'Tasdiqlash',
      loadingLabel: 'Tasdiqlanmoqda...',
    });
  }, []);

  const handleReject = useCallback((row: RequestOrderRow) => {
    setStatusConfirmTarget({
      row,
      nextStatus: 'rejected',
      status: 'danger',
      title: "So'rovni rad etish",
      message: "Ushbu so'rovni rad etasizmi?",
      confirmLabel: 'Rad etish',
      loadingLabel: 'Rad etilmoqda...',
    });
  }, []);

  const handleCancel = useCallback((row: RequestOrderRow) => {
    setStatusConfirmTarget({
      row,
      nextStatus: 'cancelled',
      status: 'warning',
      title: "So'rovni bekor qilish",
      message:
        "Tasdiqlangan so'rovni bekor qilmoqchimisiz? Bu amal o'zgarishlarni orqaga qaytaradi.",
      confirmLabel: 'Bekor qilish',
      loadingLabel: 'Bekor qilinmoqda...',
    });
  }, []);

  const handleArchive = useCallback(
    async (row: RequestOrderRow) => {
      setPendingRequestIds((prev) => new Set(prev).add(row.requestId));

      try {
        await archiveBranchReplenishmentRequest(row.requestId);
        toastRef.current.success("So'rov arxivlandi");
        reload();
      } catch (err) {
        console.error('BranchesOrdersPage: failed to archive order', err);
        toastRef.current.error("So'rovni arxivlab bo'lmadi. Qayta urinib ko'ring.");
      } finally {
        setPendingRequestIds((prev) => {
          const next = new Set(prev);
          next.delete(row.requestId);
          return next;
        });
      }
    },
    [reload],
  );

  return {
    pendingRequestIds,
    archiveTarget,
    statusConfirmTarget,
    setArchiveTarget,
    setStatusConfirmTarget,
    runStatusAction,
    handleApprove,
    handleReject,
    handleCancel,
    handleArchive,
  };
}
