import { useCallback } from 'react';
import type { OnlineCommentRow, ReviewStatus } from '../online-comments.types';

type ToastLike = {
  promise: <T>(
    promise: Promise<T>,
    messages: { loading: string; success: string; error: string },
  ) => Promise<T>;
};

type Args = {
  toast: ToastLike;
  updateStatus: (id: number, status: ReviewStatus) => Promise<boolean>;
  archiveComment: (id: number) => Promise<boolean>;
};

export function useOnlineCommentsToastActions({
  toast,
  updateStatus,
  archiveComment,
}: Args) {
  const approveComment = useCallback(
    async (row: OnlineCommentRow) =>
      toast.promise(
        (async () => {
          const ok = await updateStatus(row.id, 'approved');
          if (!ok) throw new Error('approve_failed');
          return true;
        })(),
        {
          loading: "Sharh tasdiqlanmoqda...",
          success: 'Sharh tasdiqlandi.',
          error: "Sharhni tasdiqlab bo'lmadi.",
        },
      ),
    [toast, updateStatus],
  );

  const rejectComment = useCallback(
    async (row: OnlineCommentRow) =>
      toast.promise(
        (async () => {
          const ok = await updateStatus(row.id, 'rejected');
          if (!ok) throw new Error('reject_failed');
          return true;
        })(),
        {
          loading: "Sharh rad etilmoqda...",
          success: 'Sharh rad etildi.',
          error: "Sharhni rad etib bo'lmadi.",
        },
      ),
    [toast, updateStatus],
  );

  const archiveCommentWithToast = useCallback(
    async (row: OnlineCommentRow) =>
      toast.promise(
        (async () => {
          const ok = await archiveComment(row.id);
          if (!ok) throw new Error('archive_failed');
          return true;
        })(),
        {
          loading: 'Sharh arxivlanmoqda...',
          success: 'Sharh arxivlandi.',
          error: "Sharhni arxivlab bo'lmadi.",
        },
      ),
    [toast, archiveComment],
  );

  const updateStatusInModal = useCallback(
    async (row: OnlineCommentRow, nextStatus: ReviewStatus) => {
      if (row.status === nextStatus) return false;
      return toast.promise(
        (async () => {
          const ok = await updateStatus(row.id, nextStatus);
          if (!ok) throw new Error('update_failed');
          return true;
        })(),
        {
          loading:
            nextStatus === 'approved'
              ? "Sharh tasdiqlanmoqda..."
              : nextStatus === 'rejected'
                ? "Sharh rad etilmoqda..."
                : "Sharh yangilanmoqda...",
          success:
            nextStatus === 'approved'
              ? 'Sharh tasdiqlandi.'
              : nextStatus === 'rejected'
                ? 'Sharh rad etildi.'
                : 'Sharh yangilandi.',
          error: "Sharhni yangilab bo'lmadi.",
        },
      );
    },
    [toast, updateStatus],
  );

  return {
    approveComment,
    rejectComment,
    archiveCommentWithToast,
    updateStatusInModal,
  };
}
