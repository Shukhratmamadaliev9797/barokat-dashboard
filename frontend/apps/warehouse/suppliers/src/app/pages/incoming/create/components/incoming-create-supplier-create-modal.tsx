import { useTranslation } from '@frontend-nx2/i18n';
import {
  DateInput,
  FormActions,
  ModalLayout,
  SearchSelectInput,
  Typography,
} from '@frontend-nx2/ui';

type SupplierDraftForm = {
  name: string;
  telephone: string;
  telephone2: string;
  address: string;
  term: string;
};

type IncomingCreateSupplierCreateModalProps = {
  isOpen: boolean;
  isSaving: boolean;
  form: SupplierDraftForm;
  onClose: () => void;
  onSubmit: () => void;
  onNameChange: (value: string) => void;
  onTelephoneChange: (value: string) => void;
  onTelephone2Change: (value: string) => void;
  onTermChange: (value: string) => void;
  onAddressChange: (value: string) => void;
};

export function IncomingCreateSupplierCreateModal({
  isOpen,
  isSaving,
  form,
  onClose,
  onSubmit,
  onNameChange,
  onTelephoneChange,
  onTelephone2Change,
  onTermChange,
  onAddressChange,
}: IncomingCreateSupplierCreateModalProps) {
  const { t } = useTranslation();

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Yangi ta'minotchi"
      widthClassName="max-w-xl"
      footer={
        <FormActions
          isSubmitting={isSaving}
          onCancel={onClose}
          onSubmit={onSubmit}
          cancelLabel="Bekor qilish"
          submitLabel="Qo'shish"
          submittingLabel="Saqlanmoqda..."
        />
      }
    >
      <div className="space-y-3">
        <SearchSelectInput
          label="Nomi"
          required
          value={form.name}
          onChange={onNameChange}
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <SearchSelectInput
            label="Telefon"
            required
            value={form.telephone}
            onChange={onTelephoneChange}
            placeholder="+998 90 123 45 67"
          />
          <SearchSelectInput
            label="Qo'shimcha telefon"
            value={form.telephone2}
            onChange={onTelephone2Change}
            placeholder="+998 90 123 45 67"
          />
        </div>

        <div className="space-y-1">
          <Typography as="span" variant="caption" tone="muted">
            {t('app.suppliers.form.term')}
          </Typography>
          <DateInput
            value={form.term}
            onChange={onTermChange}
            placeholder="Sanani tanlang..."
            className="w-full"
          />
        </div>

        <SearchSelectInput
          label="Manzil"
          required
          value={form.address}
          onChange={onAddressChange}
        />
      </div>
    </ModalLayout>
  );
}
