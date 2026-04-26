import { FormEvent, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  formatUzPhoneInput,
  getUzPhonePrefix,
  isUzPhoneFilled,
  useToast,
} from '@frontend-nx2/ui';
import { useForm } from 'react-hook-form';
import { fetchBranches, type BranchItem } from '../../../../services/branches.api';
import {
  assignBranchToWorker,
  createBranchWorker,
  fetchBranchWorkerById,
  updateBranchWorker,
} from '../../../../services/branch-workers.api';

export function useBranchWorkerForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const [searchParams] = useSearchParams();
  const { workerId } = useParams<{ workerId: string }>();
  const editingUserId = Number(searchParams.get('userId') ?? workerId ?? 0);
  const isEditMode = Number.isInteger(editingUserId) && editingUserId > 0;

  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [selectedBranchId, setSelectedBranchId] = useState<number>(
    Number(searchParams.get('branchId') ?? 0),
  );
  const [usernameValue, setUsernameValue] = useState('');
  const [nameValue, setNameValue] = useState('');
  const [surnameValue, setSurnameValue] = useState('');
  const [phoneNumberValue, setPhoneNumberValue] = useState(getUzPhonePrefix());
  const [submitting, setSubmitting] = useState(false);
  const [nameError, setNameError] = useState('');
  const [surnameError, setSurnameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [branchError, setBranchError] = useState('');
  const formMethods = useForm<{ password: string }>({ defaultValues: { password: '' } });

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const branchRows = await fetchBranches().catch(() => [] as BranchItem[]);
      if (cancelled) return;
      setBranches(branchRows);
      if (!selectedBranchId && branchRows[0]?.id) setSelectedBranchId(branchRows[0].id);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [selectedBranchId]);

  useEffect(() => {
    if (!isEditMode) return;
    let cancelled = false;
    const loadUser = async () => {
      const user = await fetchBranchWorkerById(editingUserId).catch(() => null);
      if (cancelled || !user) return;
      setUsernameValue(String(user.username ?? '').trim());
      setNameValue(String(user.name ?? '').trim());
      setSurnameValue(String(user.surname ?? '').trim());
      setPhoneNumberValue(
        user.phoneNumber && user.phoneNumber.trim().length > 0
          ? formatUzPhoneInput(user.phoneNumber)
          : getUzPhonePrefix(),
      );
    };
    void loadUser();
    return () => {
      cancelled = true;
    };
  }, [editingUserId, isEditMode]);

  const goBack = () => {
    navigate(
      `/main-warehouse/branches/workers${
        selectedBranchId ? `?branchId=${selectedBranchId}` : ''
      }`,
    );
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setNameError('');
    setSurnameError('');
    setPhoneError('');
    setUsernameError('');
    setBranchError('');
    formMethods.clearErrors();
    const username = usernameValue.trim();
    const password = String(formMethods.getValues('password') ?? '').trim();
    const name = nameValue.trim();
    const surname = surnameValue.trim();
    const compactPhone = phoneNumberValue.replace(/\s+/g, '').trim();

    let hasValidationError = false;
    if (!selectedBranchId) {
      setBranchError('Fillial tanlang');
      hasValidationError = true;
    }
    if (!name) {
      setNameError("Ismni to'ldiring");
      hasValidationError = true;
    }
    if (!surname) {
      setSurnameError("Familiyani to'ldiring");
      hasValidationError = true;
    }
    if (!isUzPhoneFilled(phoneNumberValue)) {
      setPhoneError("Telefon raqamini to'ldiring");
      hasValidationError = true;
    }
    if (!username) {
      setUsernameError('Loginni to‘ldiring');
      hasValidationError = true;
    }
    if (!isEditMode && !password) {
      formMethods.setError('password', { type: 'manual', message: 'Parolni to‘ldiring' });
      hasValidationError = true;
    }
    if (password && password.length < 5) {
      formMethods.setError('password', {
        type: 'manual',
        message: 'Parol kamida 5 ta belgi bo‘lishi kerak',
      });
      hasValidationError = true;
    }
    if (hasValidationError) {
      setSubmitting(false);
      return;
    }

    if (isEditMode) {
      const updated = await updateBranchWorker(editingUserId, {
        username,
        password: password || undefined,
        name: name || undefined,
        surname: surname || undefined,
        phoneNumber: isUzPhoneFilled(phoneNumberValue) ? compactPhone : undefined,
      });
      if (!updated) return finishWithError("Fillial hodimini tahrirlab bo'lmadi. Qayta urinib ko'ring.");

      const assigned = await assignBranchToWorker(editingUserId, selectedBranchId);
      if (!assigned) return finishWithError("Hodimni fillialga biriktirib bo'lmadi. Qayta urinib ko'ring.");

      setSubmitting(false);
      toastRef.current.success('Fillial hodimi yangilandi');
      goBack();
      return;
    }

    const created = await createBranchWorker({
      username,
      password,
      branchId: selectedBranchId,
      name: name || undefined,
      surname: surname || undefined,
      phoneNumber: isUzPhoneFilled(phoneNumberValue) ? compactPhone : undefined,
    });

    if (!created) return finishWithError("Fillial hodimini yaratib bo'lmadi. Qayta urinib ko'ring.");

    setSubmitting(false);
    toastRef.current.success('Fillial hodimi yaratildi');
    goBack();
  };

  const finishWithError = (message: string) => {
    setSubmitting(false);
    toastRef.current.error(message);
  };

  return {
    branches,
    selectedBranchId,
    setSelectedBranchId: (value: number) => {
      if (branchError) setBranchError('');
      setSelectedBranchId(value);
    },
    usernameValue,
    setUsernameValue: (value: string) => {
      if (usernameError) setUsernameError('');
      setUsernameValue(value);
    },
    nameValue,
    setNameValue: (value: string) => {
      if (nameError) setNameError('');
      setNameValue(value);
    },
    surnameValue,
    setSurnameValue: (value: string) => {
      if (surnameError) setSurnameError('');
      setSurnameValue(value);
    },
    phoneNumberValue,
    setPhoneNumberValue: (value: string) => {
      if (phoneError) setPhoneError('');
      setPhoneNumberValue(value);
    },
    submitting,
    isEditMode,
    nameError,
    surnameError,
    phoneError,
    usernameError,
    branchError,
    formMethods,
    submit,
    goBack,
  };
}
