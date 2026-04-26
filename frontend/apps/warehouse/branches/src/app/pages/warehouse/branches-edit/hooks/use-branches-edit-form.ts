import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  formatUzPhoneInput,
  getUzPhonePrefix,
  isUzPhoneFilled,
  useToast,
} from '@frontend-nx2/ui';
import type { UseFormReturn } from 'react-hook-form';
import { fetchBranchById, updateBranch } from '../../../../services/branches.api';
import { UZBEKISTAN_REGIONS } from '../../branches-create/data/uzbekistan-locations';
import type { BranchEditFormValues } from '../types/branches-edit.types';

type Params = {
  branchId: number;
  methods: UseFormReturn<BranchEditFormValues>;
};

export function useBranchesEditForm({ branchId, methods }: Params) {
  const navigate = useNavigate();
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState(getUzPhonePrefix());
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!Number.isInteger(branchId) || branchId <= 0) {
      toastRef.current.error("Noto'g'ri fillial havolasi");
      navigate('/main-warehouse/branches/info', { replace: true });
      return;
    }

    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const branch = await fetchBranchById(branchId);
        if (!mounted || !branch) {
          if (mounted) {
            toastRef.current.error('Fillial topilmadi');
            navigate('/main-warehouse/branches/info', { replace: true });
          }
          return;
        }

        setName(branch.name ?? '');
        setAddress(branch.addressLine1 ?? '');
        setPhone(
          branch.phoneNumber
            ? formatUzPhoneInput(branch.phoneNumber)
            : getUzPhonePrefix(),
        );
        setEmail(branch.email ?? '');
        setDistrict(branch.city ?? '');
        setRegion(branch.region ?? '');
        methods.reset({ description: branch.notes ?? '' });
      } catch (err) {
        if (!mounted) return;
        console.error('BranchesEditPage: failed to load branch', err);
        toastRef.current.error("Ma'lumotlarni yuklab bo'lmadi. Qayta urinib ko'ring.");
        navigate('/main-warehouse/branches/info', { replace: true });
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [branchId, methods, navigate]);

  const canSave = useMemo(
    () =>
      name.trim().length > 0 &&
      address.trim().length > 0 &&
      region.trim().length > 0 &&
      district.trim().length > 0 &&
      !saving &&
      !loading,
    [address, district, loading, name, region, saving],
  );

  const districtOptions = useMemo(
    () => UZBEKISTAN_REGIONS.find((item) => item.region === region)?.districts ?? [],
    [region],
  );

  const onPhoneChange = (value: string) => setPhone(formatUzPhoneInput(value));

  const onRegionChange = (value: string) => {
    setRegion(value);
    setDistrict('');
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSave || !Number.isInteger(branchId) || branchId <= 0) return;

    setSaving(true);
    try {
      const compactPhone = phone.replace(/\s+/g, '').trim();
      const description = methods.getValues('description') ?? '';
      await updateBranch(branchId, {
        name: name.trim(),
        addressLine1: address.trim(),
        phoneNumber: isUzPhoneFilled(phone) ? compactPhone : undefined,
        email: email.trim() || undefined,
        city: district.trim() || undefined,
        region: region.trim() || undefined,
        notes: description.trim() || undefined,
        status: 'active',
      });
      toastRef.current.success("Fillial ma'lumotlari yangilandi");
      navigate('/main-warehouse/branches/info');
    } catch (err) {
      console.error('BranchesEditPage: failed to update branch', err);
      toastRef.current.error("Amalni bajarib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setSaving(false);
    }
  };

  return {
    address,
    canSave,
    district,
    districtOptions,
    email,
    loading,
    name,
    onPhoneChange,
    onRegionChange,
    onSubmit,
    phone,
    region,
    saving,
    setAddress,
    setDistrict,
    setEmail,
    setName,
  };
}
