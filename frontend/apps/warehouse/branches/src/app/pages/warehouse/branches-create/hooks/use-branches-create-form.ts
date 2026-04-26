import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  formatUzPhoneInput,
  getUzPhonePrefix,
  isUzPhoneFilled,
  useToast,
} from '@frontend-nx2/ui';
import { UseFormReturn } from 'react-hook-form';
import { createBranch } from '../../../../services/branches.api';
import { UZBEKISTAN_REGIONS } from '../data/uzbekistan-locations';
import type { BranchCreateFormValues } from '../types/branches-create.types';

type Params = {
  methods: UseFormReturn<BranchCreateFormValues>;
};

export function useBranchesCreateForm({ methods }: Params) {
  const navigate = useNavigate();
  const toast = useToast();

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState(getUzPhonePrefix());
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('');
  const [region, setRegion] = useState('');
  const [saving, setSaving] = useState(false);

  const canSave = useMemo(
    () =>
      name.trim().length > 0 &&
      address.trim().length > 0 &&
      region.trim().length > 0 &&
      district.trim().length > 0 &&
      !saving,
    [address, district, name, region, saving],
  );

  const districtOptions = useMemo(
    () => UZBEKISTAN_REGIONS.find((item) => item.region === region)?.districts ?? [],
    [region],
  );

  const onPhoneChange = (value: string) => {
    setPhone(formatUzPhoneInput(value));
  };

  const onRegionChange = (value: string) => {
    setRegion(value);
    setDistrict('');
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    try {
      const compactPhone = phone.replace(/\s+/g, '').trim();
      const description = methods.getValues('description') ?? '';

      await createBranch({
        name: name.trim(),
        addressLine1: address.trim(),
        phoneNumber: isUzPhoneFilled(phone) ? compactPhone : undefined,
        email: email.trim() || undefined,
        city: district.trim() || undefined,
        region: region.trim() || undefined,
        notes: description.trim() || undefined,
        status: 'active',
      });

      toast.success("Fillial muvaffaqiyatli yaratildi");
      navigate('/main-warehouse/branches/info');
    } catch (err) {
      console.error('BranchesCreatePage: failed to create branch', err);
      toast.error("Amalni bajarib bo'lmadi. Qayta urinib ko'ring.");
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
