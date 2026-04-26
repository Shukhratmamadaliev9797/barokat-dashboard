import { useMemo, useState } from 'react';
import type {
  ClientHardDeleteCheckResponse,
  ClientItem,
} from '../../../services/clients.api';
import {
  fetchClientHardDeleteCheck,
  hardDeleteClient,
} from '../../../services/clients.api';

type ToastLike = {
  error: (message: string) => void;
  success: (message: string) => void;
};

export function useClientDeleteFlow(params: {
  apiBase: string;
  rows: ClientItem[];
  toast: ToastLike;
  reload: () => Promise<void>;
}) {
  const { apiBase, rows, toast, reload } = params;
  const [deleteTarget, setDeleteTarget] = useState<ClientItem | null>(null);
  const [deleteCheck, setDeleteCheck] = useState<ClientHardDeleteCheckResponse | null>(null);
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteTargetName = useMemo(() => {
    if (!deleteTarget) return '';
    return `${deleteTarget.name || ''} ${deleteTarget.surname || ''}`.trim();
  }, [deleteTarget]);

  const closeDeleteModals = () => {
    setDeleteTarget(null);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(false);
    setShowDeleteBlockedModal(false);
    setIsDeleting(false);
  };

  const requestHardDelete = async (clientId: number) => {
    const target = rows.find((item) => item.id === clientId) ?? null;
    if (!target) return;

    setDeleteTarget(target);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(true);
    setShowDeleteBlockedModal(false);

    const check = await fetchClientHardDeleteCheck(apiBase, clientId);
    setIsDeleteCheckLoading(false);

    if (!check) {
      setDeleteCheck({
        canDelete: false,
        references: [],
        saleDocumentsCount: 0,
        positiveBalances: [],
        reasons: ["O'chirish tekshiruvini olib bo'lmadi. Qayta urinib ko'ring."],
      });
      setShowDeleteBlockedModal(true);
      return;
    }

    setDeleteCheck(check);
    setShowDeleteBlockedModal(!check.canDelete);
  };

  const confirmHardDelete = async () => {
    if (!deleteTarget) return;

    setIsDeleting(true);
    const result = await hardDeleteClient(apiBase, deleteTarget.id);
    setIsDeleting(false);

    if (!result.ok) {
      if (result.reasons.length > 0) {
        setDeleteCheck((prev) => ({
          canDelete: false,
          references: prev?.references ?? [],
          saleDocumentsCount: prev?.saleDocumentsCount ?? 0,
          positiveBalances: prev?.positiveBalances ?? [],
          reasons: result.reasons,
        }));
        setShowDeleteBlockedModal(true);
      } else {
        toast.error(result.message ?? "Xaridorni o'chirib bo'lmadi");
      }
      return;
    }

    toast.success("Xaridor o'chirildi");
    closeDeleteModals();
    await reload();
  };

  return {
    deleteCheck,
    deleteTarget,
    deleteTargetName,
    isDeleteCheckLoading,
    isDeleting,
    showDeleteBlockedModal,
    closeDeleteModals,
    confirmHardDelete,
    requestHardDelete,
  };
}
