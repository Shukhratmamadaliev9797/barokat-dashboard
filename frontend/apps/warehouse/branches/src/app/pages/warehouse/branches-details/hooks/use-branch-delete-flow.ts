import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchBranchHardDeleteCheck,
  hardDeleteBranch,
  type BranchHardDeleteCheckResponse,
  type BranchItem,
} from '../../../../services/branches.api';

type Params = {
  branch: BranchItem | null;
};

export function useBranchDeleteFlow({ branch }: Params) {
  const navigate = useNavigate();
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const [deleteTarget, setDeleteTarget] = useState<BranchItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteCheck, setDeleteCheck] =
    useState<BranchHardDeleteCheckResponse | null>(null);
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);

  const triggerDeleteFlow = async () => {
    if (!branch) return;
    setDeleteTarget(branch);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(true);

    try {
      const payload = await fetchBranchHardDeleteCheck(branch.id);
      setDeleteCheck(payload);
      setShowDeleteBlockedModal(!payload.canDelete);
    } catch (err) {
      console.error('BranchesDetailsPage: failed to fetch hard-delete pre-check', err);
      setDeleteTarget(null);
      toastRef.current.error(
        "O'chirish uchun tekshiruvni olib bo'lmadi. Qayta urinib ko'ring.",
      );
    } finally {
      setIsDeleteCheckLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget || !deleteCheck || !deleteCheck.canDelete) return;

    setIsDeleting(true);
    try {
      await hardDeleteBranch(deleteTarget.id);
      toastRef.current.success("Fillial o'chirildi");
      navigate('/main-warehouse/branches/info');
    } catch (err) {
      console.error('BranchesDetailsPage: failed to hard delete branch', err);
      toastRef.current.error("Fillialni o'chirib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setIsDeleting(false);
    }
  };

  const closeDeleteModals = () => {
    setShowDeleteBlockedModal(false);
    setDeleteTarget(null);
    setDeleteCheck(null);
  };

  const deleteBlockedMessage = deleteCheck?.reasons?.length
    ? `${deleteCheck.reasons.join('; ')}. Hard delete hozircha ruxsat etilmaydi.`
    : "Bu fillialni hozircha o'chirib bo'lmaydi.";

  return {
    closeDeleteModals,
    confirmDelete,
    deleteBlockedMessage,
    deleteCheck,
    deleteTarget,
    isDeleteCheckLoading,
    isDeleting,
    showDeleteBlockedModal,
    triggerDeleteFlow,
  };
}
