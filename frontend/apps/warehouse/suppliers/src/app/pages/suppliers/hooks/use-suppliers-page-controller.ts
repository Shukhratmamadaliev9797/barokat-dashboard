import { useState } from 'react';
import { useTranslation } from '@frontend-nx2/i18n';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchSupplierHardDeleteCheck,
  hardDeleteSupplier,
  supplierApiBase,
  type SupplierHardDeleteCheckResponse,
  type SupplierItem,
} from '../services/suppliers.api';
import { useSuppliersPage } from './use-suppliers-page';

const DELETE_CHECK_ERROR = "O'chirish tekshiruvini olib bo'lmadi. Qayta urinib ko'ring.";
const DELETE_ERROR = "Ta'minotchini o'chirib bo'lmadi";
const DELETE_SUCCESS = "Ta'minotchi o'chirildi";

export function useSuppliersPageController() {
  const { t } = useTranslation();
  const toast = useToast();
  const apiBase = supplierApiBase();
  const { query, setQuery, rows, loading, loadError, reload, retryLoad } = useSuppliersPage(apiBase);

  const [deleteTarget, setDeleteTarget] = useState<SupplierItem | null>(null);
  const [deleteCheck, setDeleteCheck] =
    useState<SupplierHardDeleteCheckResponse | null>(null);
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const headers = [
    'name',
    'phone',
    'address',
    'balanceUzs',
    'balanceUsd',
    'balanceCard',
    'actions',
  ].map((key) => t(`app.suppliers.columns.${key}`));

  const closeDeleteModals = () => {
    setDeleteTarget(null);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(false);
    setShowDeleteBlockedModal(false);
    setIsDeleting(false);
  };

  const requestHardDelete = async (supplierId: number) => {
    const target = rows.find((item) => item.id === supplierId) ?? null;
    if (!target) return;

    setDeleteTarget(target);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(true);
    setShowDeleteBlockedModal(false);

    const check = await fetchSupplierHardDeleteCheck(apiBase, supplierId);
    setIsDeleteCheckLoading(false);

    if (!check) {
      setDeleteCheck({
        canDelete: false,
        references: [],
        positiveBalances: [],
        reasons: [DELETE_CHECK_ERROR],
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
    const result = await hardDeleteSupplier(apiBase, deleteTarget.id);
    setIsDeleting(false);

    if (!result.ok) {
      if (result.reasons.length > 0) {
        setDeleteCheck({
          canDelete: false,
          references: [],
          positiveBalances: [],
          reasons: result.reasons,
        });
        setShowDeleteBlockedModal(true);
      } else {
        toast.error(result.message ?? DELETE_ERROR);
      }
      return;
    }

    toast.success(DELETE_SUCCESS);
    closeDeleteModals();
    await reload();
  };

  return {
    query,
    setQuery,
    rows,
    loading,
    loadError,
    retryLoad,
    headers,
    deleteTarget,
    deleteCheck,
    isDeleteCheckLoading,
    showDeleteBlockedModal,
    isDeleting,
    requestHardDelete,
    confirmHardDelete,
    closeDeleteModals,
  };
}
