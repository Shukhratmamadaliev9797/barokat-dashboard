import { useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchBranchHardDeleteCheck,
  hardDeleteBranch,
  type BranchHardDeleteCheckResponse,
  type BranchItem,
} from '../../../../services/branches.api';

type Params = {
  onDeleted: () => Promise<void>;
};

export function useBranchesInfoDeleteFlow({ onDeleted }: Params) {
  const toast = useToast();

  const [deleteTarget, setDeleteTarget] = useState<BranchItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteCheck, setDeleteCheck] =
    useState<BranchHardDeleteCheckResponse | null>(null);
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);

  const openDeleteFlow = (row: BranchItem) => {
    setDeleteTarget(row);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(true);

    void fetchBranchHardDeleteCheck(row.id)
      .then((payload) => {
        setDeleteCheck(payload);
        setShowDeleteBlockedModal(!payload.canDelete);
      })
      .catch((err) => {
        console.error('BranchesInfoPage: failed to fetch hard-delete pre-check', err);
        setDeleteTarget(null);
        toast.error("O'chirish uchun tekshiruvni olib bo'lmadi. Qayta urinib ko'ring.");
      })
      .finally(() => {
        setIsDeleteCheckLoading(false);
      });
  };

  const closeDeleteFlow = () => {
    setDeleteTarget(null);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(false);
    setShowDeleteBlockedModal(false);
  };

  const confirmDelete = async () => {
    if (!deleteTarget || !deleteCheck || !deleteCheck.canDelete) return;

    setIsDeleting(true);
    try {
      await hardDeleteBranch(deleteTarget.id);
      setDeleteTarget(null);
      toast.success("Fillial o'chirildi");
      await onDeleted();
    } catch (err) {
      console.error('BranchesInfoPage: failed to hard delete branch', err);
      toast.error("Fillialni o'chirib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    closeDeleteFlow,
    confirmDelete,
    deleteCheck,
    deleteTarget,
    isDeleteCheckLoading,
    isDeleting,
    openDeleteFlow,
    setShowDeleteBlockedModal,
    showDeleteBlockedModal,
  };
}
