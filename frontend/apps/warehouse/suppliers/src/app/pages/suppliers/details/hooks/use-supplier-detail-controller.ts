import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchSupplierAktSverka,
  fetchSupplierBalance,
  fetchSupplierById,
  fetchSupplierHardDeleteCheck,
  fetchSupplierReconciliation,
  hardDeleteSupplier,
  supplierApiBase,
  type SupplierHardDeleteCheckResponse,
} from '../../services/suppliers.api';
import type { SupplierDetailController } from '../types';
import { resolveSuppliersPath } from '../utils';

export function useSupplierDetailController(): SupplierDetailController {
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const supplierId = Number(id ?? 0);
  const suppliersPath = resolveSuppliersPath(location.pathname);
  const apiBase = supplierApiBase();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [supplierName, setSupplierName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [telephone2, setTelephone2] = useState('');
  const [address, setAddress] = useState('');
  const [term, setTerm] = useState('');
  const [balance, setBalance] =
    useState<Awaited<ReturnType<typeof fetchSupplierBalance>>>(null);
  const [aktSverka, setAktSverka] =
    useState<Awaited<ReturnType<typeof fetchSupplierAktSverka>>>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentDirection, setPaymentDirection] = useState<'DEBIT' | 'CREDIT'>('CREDIT');
  const [deleteCheck, setDeleteCheck] =
    useState<SupplierHardDeleteCheckResponse | null>(null);
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const closeDeleteModals = () => {
    setDeleteCheck(null);
    setIsDeleteCheckLoading(false);
    setShowDeleteBlockedModal(false);
    setIsDeleting(false);
  };

  const requestHardDelete = async () => {
    if (!supplierId) return;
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
        reasons: ["O'chirish tekshiruvini olib bo'lmadi. Qayta urinib ko'ring."],
      });
      setShowDeleteBlockedModal(true);
      return;
    }
    setDeleteCheck(check);
    setShowDeleteBlockedModal(!check.canDelete);
  };

  const confirmHardDelete = async () => {
    if (!supplierId) return;
    setIsDeleting(true);
    const result = await hardDeleteSupplier(apiBase, supplierId);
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
        toast.error(result.message ?? "Ta'minotchini o'chirib bo'lmadi");
      }
      return;
    }

    toast.success("Ta'minotchi o'chirildi");
    closeDeleteModals();
    navigate(suppliersPath);
  };

  const onPaymentCreated = async () => {
    const [supplierBalance, supplierReconciliation] = await Promise.all([
      fetchSupplierBalance(apiBase, supplierId),
      fetchSupplierReconciliation(apiBase, supplierId),
    ]);
    setBalance(supplierBalance);
    setAktSverka(supplierReconciliation);
  };

  const load = useCallback(async () => {
    if (!supplierId) {
      setLoading(false);
      setLoadError("Ta'minotchi topilmadi");
      return;
    }
    setLoading(true);
    setLoadError(null);
    const [supplier, supplierBalance, supplierAkt] = await Promise.all([
      fetchSupplierById(apiBase, supplierId),
      fetchSupplierBalance(apiBase, supplierId),
      fetchSupplierReconciliation(apiBase, supplierId),
    ]);
    if (!supplier) {
      setLoading(false);
      setLoadError("Ta'minotchi ma'lumotini yuklab bo'lmadi");
      return;
    }
    setSupplierName(supplier.name);
    setTelephone(supplier.telephone ?? '');
    setTelephone2(supplier.telephone2 ?? '');
    setAddress(supplier.address ?? '');
    setTerm(supplier.term ? String(supplier.term).slice(0, 10) : '');
    setBalance(supplierBalance);
    setAktSverka(supplierAkt);
    setLoading(false);
  }, [apiBase, supplierId]);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    supplierId,
    apiBase,
    supplierName,
    telephone,
    telephone2,
    address,
    term,
    loading,
    loadError,
    suppliersPath,
    balance,
    aktSverka,
    isPaymentModalOpen,
    paymentDirection,
    setIsPaymentModalOpen,
    setPaymentDirection,
    deleteCheck,
    isDeleteCheckLoading,
    showDeleteBlockedModal,
    isDeleting,
    navigate,
    currentUser,
    requestHardDelete,
    confirmHardDelete,
    closeDeleteModals,
    onPaymentCreated,
    retryLoad: load,
  };
}
