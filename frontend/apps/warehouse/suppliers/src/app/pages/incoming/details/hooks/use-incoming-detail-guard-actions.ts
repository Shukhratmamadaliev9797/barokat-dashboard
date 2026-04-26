import { useMemo, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchIncomingDeleteCheck,
  fetchIncomingEditCheck,
  normalizeApiBaseUrl,
  type IncomingDeleteCheckResponse,
  type IncomingEditCheckResponse,
} from '../../services/incoming.api';
import { getShortBlockReasons } from '../utils';

type UseIncomingDetailGuardActionsParams = {
  detailId?: number;
  onNavigateEdit: (id: number) => void;
  onDeleted: () => void;
};

export function useIncomingDetailGuardActions({
  detailId,
  onNavigateEdit,
  onDeleted,
}: UseIncomingDetailGuardActionsParams) {
  const toast = useToast();
  const [editBlockInfo, setEditBlockInfo] = useState<IncomingEditCheckResponse | null>(null);
  const [deleteBlockInfo, setDeleteBlockInfo] = useState<IncomingDeleteCheckResponse | null>(
    null,
  );
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const shortEditBlockReasons = useMemo(
    () => getShortBlockReasons(editBlockInfo?.reasons, 'edit'),
    [editBlockInfo?.reasons],
  );
  const shortDeleteBlockReasons = useMemo(
    () => getShortBlockReasons(deleteBlockInfo?.reasons, 'delete'),
    [deleteBlockInfo?.reasons],
  );

  const checkEdit = async () => {
    if (!detailId) return;
    const apiBase = normalizeApiBaseUrl();
    try {
      const check = await fetchIncomingEditCheck(apiBase, detailId);
      if (check.editable) {
        onNavigateEdit(detailId);
        return;
      }
      setEditBlockInfo(check);
    } catch {
      toast.error("Tahrirlashdan oldin tekshiruvda xatolik yuz berdi");
    }
  };

  const checkDelete = async () => {
    if (!detailId) return;
    const apiBase = normalizeApiBaseUrl();
    try {
      const check = await fetchIncomingDeleteCheck(apiBase, detailId);
      if (check.deletable) {
        setShowDeleteConfirm(true);
        return;
      }
      setDeleteBlockInfo(check);
    } catch {
      toast.error("O'chirishdan oldin tekshiruvda xatolik yuz berdi");
    }
  };

  const confirmDelete = async () => {
    if (!detailId) return;
    setIsDeleting(true);
    const apiBase = normalizeApiBaseUrl();
    const response = await fetch(`${apiBase}/purchase-receipts/${detailId}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    setIsDeleting(false);
    if (!response.ok) {
      toast.error("Kirimni o'chirishda xatolik yuz berdi");
      return;
    }
    toast.success("Kirim o'chirildi");
    onDeleted();
  };

  return {
    editBlockInfo,
    deleteBlockInfo,
    showDeleteConfirm,
    isDeleting,
    shortEditBlockReasons,
    shortDeleteBlockReasons,
    setEditBlockInfo,
    setDeleteBlockInfo,
    setShowDeleteConfirm,
    checkEdit,
    checkDelete,
    confirmDelete,
  };
}

