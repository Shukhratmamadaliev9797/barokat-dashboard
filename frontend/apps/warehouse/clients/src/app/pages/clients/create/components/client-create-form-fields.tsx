import {
  DeleteIcon,
  FilterSelect,
  IconOutlineButton,
  EditIcon,
  PhoneInput,
  SearchSelectInput,
  SectionContainer,
} from '@frontend-nx2/ui';
import type { WorkerOption } from '../../../../services/clients.api';

type Props = {
  address: string;
  assignedUserId: string;
  loadingInitial: boolean;
  name: string;
  submitting: boolean;
  surname: string;
  workers: WorkerOption[];
  onAddressChange: (value: string) => void;
  onAssignedUserIdChange: (value: string) => void;
  onCancel: () => void;
  onNameChange: (value: string) => void;
  onSurnameChange: (value: string) => void;
};

export function ClientCreateFormFields({
  address,
  assignedUserId,
  loadingInitial,
  name,
  submitting,
  surname,
  workers,
  onAddressChange,
  onAssignedUserIdChange,
  onCancel,
  onNameChange,
  onSurnameChange,
}: Props) {
  return (
    <>
      <SectionContainer label="Asosiy ma'lumotlar">
        <div className="grid gap-4 md:grid-cols-2">
          <SearchSelectInput
            name="name"
            required
            label="Ism"
            value={name}
            onChange={onNameChange}
          />
          <SearchSelectInput
            name="surname"
            required
            label="Familiya"
            value={surname}
            onChange={onSurnameChange}
          />
          <PhoneInput
            name="telephone"
            required
            label="Telefon raqam"
          />
          <PhoneInput
            name="telephone2"
            label="Qo'shimcha telefon raqam"
          />
          <SearchSelectInput
            name="address"
            required
            label="Manzil"
            value={address}
            onChange={onAddressChange}
            className="md:col-span-2"
          />
          <FilterSelect
            value={assignedUserId}
            onChange={onAssignedUserIdChange}
            label="Biriktirilgan hodim"
            options={[
              { value: '', label: 'Hodim tanlang (ixtiyoriy)' },
              ...workers.map((worker) => ({
                value: String(worker.id),
                label: worker.label,
              })),
            ]}
            className="md:col-span-2"
          />
        </div>
      </SectionContainer>

      <div className="flex items-center justify-end gap-3">
        <IconOutlineButton
          label="Bekor qilish"
          size="sm"
          type="button"
          icon={<DeleteIcon size={16} />}
          iconColor="var(--color-red)"
          onClick={onCancel}
        />
        <IconOutlineButton
          label={submitting ? 'Saqlanmoqda...' : 'Saqlash'}
          size="sm"
          type="submit"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          disabled={submitting || loadingInitial}
        />
      </div>
    </>
  );
}
