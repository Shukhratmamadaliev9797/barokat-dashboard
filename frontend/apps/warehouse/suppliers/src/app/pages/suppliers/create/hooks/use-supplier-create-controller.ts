import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  createSupplier,
  fetchSupplierById,
  supplierApiBase,
  updateSupplier,
} from '../../services/suppliers.api';
import type { SupplierCreateController } from '../types';
import { extractLocalDigits, formatUzPhone, UZ_PHONE_PREFIX } from '../utils';

export function useSupplierCreateController(): SupplierCreateController {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ id?: string }>();
  const toast = useToast();
  const apiBase = supplierApiBase();

  const editingSupplierId =
    params.id && Number.isInteger(Number(params.id)) ? Number(params.id) : null;
  const isEditMode = editingSupplierId !== null && editingSupplierId > 0;

  const [loadingInitial, setLoadingInitial] = useState(isEditMode);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [telephone, setTelephone] = useState(UZ_PHONE_PREFIX);
  const [telephone2, setTelephone2] = useState(UZ_PHONE_PREFIX);
  const [term, setTerm] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!isEditMode || !editingSupplierId) return;
    let cancelled = false;
    const load = async () => {
      setLoadingInitial(true);
      setLoadError(null);
      const data = await fetchSupplierById(apiBase, editingSupplierId);
      if (cancelled) return;
      if (!data) {
        setLoadError("Ta'minotchi ma'lumotini yuklab bo'lmadi");
        setLoadingInitial(false);
        return;
      }
      setName(data.name ?? '');
      setTelephone(data.telephone ? formatUzPhone(data.telephone) : UZ_PHONE_PREFIX);
      setTelephone2(data.telephone2 ? formatUzPhone(data.telephone2) : UZ_PHONE_PREFIX);
      setAddress(data.address ?? '');
      setTerm(data.term ? String(data.term).slice(0, 10) : '');
      setLoadingInitial(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [apiBase, editingSupplierId, isEditMode, navigate]);

  const retryLoad = async () => {
    if (!isEditMode || !editingSupplierId) {
      setLoadError(null);
      return;
    }
    setLoadingInitial(true);
    setLoadError(null);
    const data = await fetchSupplierById(apiBase, editingSupplierId);
    if (!data) {
      setLoadError("Ta'minotchi ma'lumotini yuklab bo'lmadi");
      setLoadingInitial(false);
      return;
    }
    setName(data.name ?? '');
    setTelephone(data.telephone ? formatUzPhone(data.telephone) : UZ_PHONE_PREFIX);
    setTelephone2(data.telephone2 ? formatUzPhone(data.telephone2) : UZ_PHONE_PREFIX);
    setAddress(data.address ?? '');
    setTerm(data.term ? String(data.term).slice(0, 10) : '');
    setLoadingInitial(false);
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitting(true);
    const phoneDigits = extractLocalDigits(telephone);
    const phone2Digits = extractLocalDigits(telephone2);
    const formattedTelephone =
      phoneDigits.length === 9 ? formatUzPhone(phoneDigits) : '';
    const formattedTelephone2 =
      phone2Digits.length === 9 ? formatUzPhone(phone2Digits) : undefined;

    const payload = {
      name: String(name ?? '').trim(),
      telephone: formattedTelephone,
      telephone2: formattedTelephone2,
      address: String(address ?? '').trim(),
      term: term.trim() || undefined,
    };

    if (!payload.name || !payload.telephone || !payload.address) {
      setSubmitting(false);
      toast.error(t('common.error'));
      return;
    }

    const created = isEditMode
      ? await updateSupplier(apiBase, editingSupplierId as number, payload)
      : await createSupplier(apiBase, payload);
    setSubmitting(false);
    if (!created?.id) {
      toast.error(t('common.error'));
      return;
    }
    toast.success(isEditMode ? "Ta'minotchi yangilandi" : t('common.success'));
    if (isEditMode) {
      navigate('/suppliers');
      return;
    }
    const search = new URLSearchParams(location.search);
    const returnTo = search.get('returnTo') || '/suppliers';
    const nextSearch = returnTo.includes('?') ? '&' : '?';
    navigate(`${returnTo}${nextSearch}createdSupplierId=${created.id}`);
  };

  return {
    isEditMode,
    loadingInitial,
    loadError,
    submitting,
    form: { name, telephone, telephone2, term, address },
    setName,
    setTelephone: (value) => setTelephone(formatUzPhone(value)),
    setTelephone2: (value) => setTelephone2(formatUzPhone(value)),
    setTerm,
    setAddress,
    submit,
    retryLoad,
    cancel: () => navigate(-1),
    openSuppliers: () => navigate('/suppliers'),
  };
}
