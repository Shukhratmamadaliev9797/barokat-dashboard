import {
  DeleteIcon,
  EditIcon,
  FilterField,
  FilterSelect,
  IconOutlineButton,
  SearchSelectInput,
  SectionContainer,
  TextareaInput,
} from '@frontend-nx2/ui';
import type { FormEvent } from 'react';
import { FormProvider, type UseFormReturn } from 'react-hook-form';
import { UZBEKISTAN_REGIONS } from '../../branches-create/data/uzbekistan-locations';
import type { BranchEditFormValues } from '../types/branches-edit.types';

type Props = {
  address: string;
  canSave: boolean;
  district: string;
  districtOptions: string[];
  email: string;
  methods: UseFormReturn<BranchEditFormValues>;
  name: string;
  onCancel: () => void;
  onPhoneChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  phone: string;
  region: string;
  loading: boolean;
  saving: boolean;
  setAddress: (value: string) => void;
  setDistrict: (value: string) => void;
  setEmail: (value: string) => void;
  setName: (value: string) => void;
};

export function BranchesEditForm({
  address,
  canSave,
  district,
  districtOptions,
  email,
  methods,
  name,
  onCancel,
  onPhoneChange,
  onRegionChange,
  onSubmit,
  phone,
  region,
  loading,
  saving,
  setAddress,
  setDistrict,
  setEmail,
  setName,
}: Props) {
  return (
    <form className="space-y-5" autoComplete="off" onSubmit={onSubmit}>
      <FormProvider {...methods}>
        <SectionContainer label="Asosiy ma'lumotlar" containerClassName="p-4">
          <div className="grid gap-2">
            <SearchSelectInput label="Fillial nomi" value={name} onChange={setName} />

            <div className="grid gap-2 md:grid-cols-2">
              <SearchSelectInput
                label="Telefon raqam"
                value={phone}
                onChange={onPhoneChange}
              />
              <SearchSelectInput label="Email" value={email} onChange={setEmail} />
            </div>

            <div className="grid gap-2 md:grid-cols-2">
              <FilterField label="Viloyat">
                <FilterSelect
                  value={region}
                  onChange={onRegionChange}
                  options={[
                    { value: '', label: 'Viloyatni tanlang' },
                    ...UZBEKISTAN_REGIONS.map((item) => ({
                      value: item.region,
                      label: item.region,
                    })),
                  ]}
                />
              </FilterField>

              <FilterField label="Tuman">
                <FilterSelect
                  value={district}
                  onChange={(value: string) => setDistrict(value)}
                  options={[
                    {
                      value: '',
                      label: region ? 'Tumanni tanlang' : 'Avval viloyatni tanlang',
                    },
                    ...districtOptions.map((item) => ({ value: item, label: item })),
                  ]}
                  style={!region ? { opacity: 0.7 } : undefined}
                />
              </FilterField>
            </div>

            <SearchSelectInput label="Address" value={address} onChange={setAddress} />
            <TextareaInput name="description" label="Qisqa ma'lumot" rows={3} autoResize />
          </div>
        </SectionContainer>
      </FormProvider>

      <div className="mt-2 flex items-center justify-end gap-3">
        <IconOutlineButton
          type="button"
          size="sm"
          label="Bekor qilish"
          icon={<DeleteIcon size={16} />}
          iconColor="var(--color-red)"
          onClick={onCancel}
        />
        <IconOutlineButton
          type="submit"
          size="sm"
          label={loading ? 'Yuklanmoqda...' : saving ? 'Saqlanmoqda...' : 'Saqlash'}
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          disabled={!canSave}
        />
      </div>
    </form>
  );
}
