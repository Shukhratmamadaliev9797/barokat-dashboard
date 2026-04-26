import {
  DeleteIcon,
  DateInput,
  EditIcon,
  IconOutlineButton,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type { SupplierCreateController } from '../types';

type Props = {
  controller: SupplierCreateController;
  onSubmit: () => void;
};

export function SupplierCreateForm({ controller, onSubmit }: Props) {
  const { t } = useTranslation();

  return (
    <form
      className="space-y-4"
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        void onSubmit();
      }}
    >
      <SectionContainer label="Asosiy ma'lumotlar">
        <div className="grid gap-4 md:grid-cols-2">
          <input type="text" autoComplete="username" className="hidden" tabIndex={-1} aria-hidden="true" />
          <input type="password" autoComplete="new-password" className="hidden" tabIndex={-1} aria-hidden="true" />

          <SearchSelectInput
            name="name"
            required
            autoComplete="new-password"
            label={t('app.suppliers.form.name')}
            value={controller.form.name}
            onChange={controller.setName}
          />
          <SearchSelectInput
            name="telephone"
            required
            autoComplete="new-password"
            inputMode="numeric"
            label={t('app.suppliers.form.telephone')}
            value={controller.form.telephone}
            onChange={controller.setTelephone}
          />
          <SearchSelectInput
            name="telephone2"
            autoComplete="new-password"
            inputMode="numeric"
            label={t('app.suppliers.form.telephone2')}
            value={controller.form.telephone2}
            onChange={controller.setTelephone2}
          />

          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {t('app.suppliers.form.term')}
            </Typography>
            <DateInput
              value={controller.form.term}
              onChange={controller.setTerm}
              placeholder="Sanani tanlang..."
              className="w-full"
            />
            <input type="hidden" name="term" value={controller.form.term} />
          </div>

          <SearchSelectInput
            name="address"
            required
            autoComplete="new-password"
            label={t('app.suppliers.form.address')}
            value={controller.form.address}
            onChange={controller.setAddress}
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
          onClick={controller.cancel}
        />
        <IconOutlineButton
          label={controller.submitting ? t('common.sending') : 'Saqlash'}
          size="sm"
          type="submit"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          disabled={controller.submitting || controller.loadingInitial}
        />
      </div>
    </form>
  );
}
