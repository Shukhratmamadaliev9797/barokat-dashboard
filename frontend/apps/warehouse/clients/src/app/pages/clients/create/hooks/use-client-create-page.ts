import { useEffect, useRef, useState } from 'react';
import type { NavigateFunction } from 'react-router-dom';
import type { UseFormReturn } from 'react-hook-form';
import {
  createClientWithResult,
  fetchClientById,
  fetchWorkersOptions,
  updateClientWithResult,
  type WorkerOption,
} from '../../../../services/clients.api';
import type { ClientCreateFormValues } from '../types/client-create.types';
import { extractErrorMessage } from '../utils/client-create-error.utils';
import {
  extractLocalDigits,
  formatUzPhone,
} from '../utils/client-create-phone.utils';

type ToastLike = {
  error: (message: string) => void;
  success: (message: string) => void;
};

type Params = {
  apiBase: string;
  editingClientId: number | null;
  isEditMode: boolean;
  methods: UseFormReturn<ClientCreateFormValues>;
  navigate: NavigateFunction;
  toast: ToastLike;
};

export function useClientCreatePage(params: Params) {
  const { apiBase, editingClientId, isEditMode, methods, navigate, toast } = params;
  const [loadingInitial, setLoadingInitial] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [workers, setWorkers] = useState<WorkerOption[]>([]);
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [address, setAddress] = useState('');
  const [assignedUserId, setAssignedUserId] = useState('');
  const workersLoadErrorShownRef = useRef(false);
  const editLoadErrorShownForIdRef = useRef<number | null>(null);

  useEffect(() => {
    let isActive = true;
    void (async () => {
      try {
        const nextWorkers = await fetchWorkersOptions();
        if (!isActive) return;
        setWorkers(nextWorkers);
        workersLoadErrorShownRef.current = false;
      } catch (error) {
        if (!isActive) return;
        setWorkers([]);
        if (!workersLoadErrorShownRef.current) {
          toast.error(
            extractErrorMessage(error) ?? "Hodimlar ro'yxatini yuklab bo'lmadi",
          );
          workersLoadErrorShownRef.current = true;
        }
      }
    })();
    return () => {
      isActive = false;
    };
  }, [toast]);

  useEffect(() => {
    if (!isEditMode || !editingClientId) return;
    let cancelled = false;

    const load = async () => {
      setLoadingInitial(true);
      const data = await fetchClientById(apiBase, editingClientId);
      if (cancelled) return;

      if (!data) {
        if (editLoadErrorShownForIdRef.current !== editingClientId) {
          toast.error("Xaridor ma'lumotini yuklab bo'lmadi");
          editLoadErrorShownForIdRef.current = editingClientId;
        }
        navigate('/clients/clients');
        return;
      }

      editLoadErrorShownForIdRef.current = null;
      setName(data.name ?? '');
      setSurname(data.surname ?? '');
      setAddress(data.address ?? '');
      setAssignedUserId(data.assignedUserId ? String(data.assignedUserId) : '');
      methods.setValue('telephone', data.telephone ? String(data.telephone) : '998');
      methods.setValue('telephone2', data.telephone2 ? String(data.telephone2) : '998');
      setLoadingInitial(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [apiBase, editingClientId, isEditMode, methods, navigate, toast]);

  const onSubmit = async (values: ClientCreateFormValues) => {
    if (submitting) return;

    if (!name.trim()) return toast.error("Ism maydoni majburiy");
    if (!surname.trim()) return toast.error("Familiya maydoni majburiy");
    if (!address.trim()) return toast.error("Manzil maydoni majburiy");

    const phoneDigits = extractLocalDigits(values.telephone);
    if (phoneDigits.length !== 9) {
      toast.error("Telefon raqam noto'g'ri kiritilgan");
      return;
    }

    const phone2Digits = extractLocalDigits(values.telephone2);
    if (phone2Digits.length > 0 && phone2Digits.length !== 9) {
      toast.error("Qo'shimcha telefon raqam noto'g'ri kiritilgan");
      return;
    }

    const payload = {
      name: name.trim(),
      surname: surname.trim(),
      telephone: formatUzPhone(values.telephone),
      telephone2:
        phone2Digits.length === 9
          ? formatUzPhone(values.telephone2)
          : undefined,
      address: address.trim(),
      assignedUserId: assignedUserId ? Number(assignedUserId) : undefined,
    };

    setSubmitting(true);
    const result = isEditMode
      ? await updateClientWithResult(apiBase, editingClientId as number, payload)
      : await createClientWithResult(apiBase, payload);
    setSubmitting(false);

    if (!result.ok || !result.item?.id) {
      toast.error(result.message ?? 'Xaridorni saqlashda xatolik yuz berdi');
      return;
    }

    toast.success(isEditMode ? 'Xaridor yangilandi' : 'Xaridor yaratildi');
    navigate('/clients/clients');
  };

  return {
    address,
    assignedUserId,
    loadingInitial,
    name,
    submitting,
    surname,
    workers,
    onSubmit,
    setAddress,
    setAssignedUserId,
    setName,
    setSurname,
  };
}
