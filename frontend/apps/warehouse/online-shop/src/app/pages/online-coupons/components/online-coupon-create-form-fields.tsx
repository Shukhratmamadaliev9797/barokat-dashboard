import {
  DateInput,
  FormActions,
  Input,
  SectionContainer,
  SelectInput,
  Typography,
} from '@frontend-nx2/ui';
import type {
  FieldErrors,
  UseFormSetValue,
  UseFormWatch,
} from 'react-hook-form';
import type { OnlineCouponCreateFormValues } from '../types/online-coupon-create-form.types';

type OnlineCouponCreateFormFieldsProps = {
  errors: FieldErrors<OnlineCouponCreateFormValues>;
  watch: UseFormWatch<OnlineCouponCreateFormValues>;
  setValue: UseFormSetValue<OnlineCouponCreateFormValues>;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: () => void;
};

const discountTypeOptions = [
  { value: 'percent', label: 'Foiz (%)' },
  { value: 'fixed_amount', label: 'Pul summasi' },
];

export function OnlineCouponCreateFormFields({
  errors,
  watch,
  setValue,
  isSubmitting,
  onCancel,
  onSubmit,
}: OnlineCouponCreateFormFieldsProps) {
  return (
    <>
      <SectionContainer label="Asosiy ma'lumotlar">
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            name="code"
            label="Promokod kodi"
            required
            placeholder="Masalan: WELCOME10"
            onBlur={(event) => {
              setValue('code', event.currentTarget.value.trim().toUpperCase(), {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
              });
            }}
          />

          <Input
            name="name"
            label="Promokod nomi (ixtiyoriy)"
            placeholder="Masalan: Birinchi buyurtma uchun"
          />

          <SelectInput
            name="discountType"
            label="Chegirma turi"
            options={discountTypeOptions}
          />

          <Input
            name="discountValue"
            label="Qiymat"
            required
            inputMode="decimal"
            placeholder={
              watch('discountType') === 'percent'
                ? 'Masalan: 20'
                : 'Masalan: 15000'
            }
          />

          <Input name="startsAt" type="hidden" aria-hidden className="hidden" />
          <div className="space-y-1">
            <DateInput
              label="Boshlanish vaqti (ixtiyoriy)"
              value={watch('startsAt') || ''}
              max={watch('endsAt') || undefined}
              onChange={(value) =>
                setValue('startsAt', value, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                })
              }
              placeholder="Sanani tanlang"
            />
            {errors.startsAt?.message ? (
              <Typography variant="caption" tone="warning">
                {String(errors.startsAt.message)}
              </Typography>
            ) : null}
          </div>

          <Input name="endsAt" type="hidden" aria-hidden className="hidden" />
          <div className="space-y-1">
            <DateInput
              label="Tugash vaqti (ixtiyoriy)"
              value={watch('endsAt') || ''}
              min={watch('startsAt') || undefined}
              onChange={(value) =>
                setValue('endsAt', value, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                })
              }
              placeholder="Sanani tanlang"
            />
            {errors.endsAt?.message ? (
              <Typography variant="caption" tone="warning">
                {String(errors.endsAt.message)}
              </Typography>
            ) : null}
          </div>
        </div>
      </SectionContainer>

      <SectionContainer label="Qo'shimcha shartlar">
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            name="maxDiscountAmount"
            label="Max chegirma summasi (ixtiyoriy)"
            inputMode="decimal"
            placeholder="Masalan: 50000"
          />

          <Input
            name="minOrderAmount"
            label="Minimal buyurtma summasi (ixtiyoriy)"
            inputMode="decimal"
            placeholder="Masalan: 100000"
          />

          <Input
            name="usageLimit"
            label="Umumiy foydalanish limiti (ixtiyoriy)"
            inputMode="numeric"
            placeholder="Masalan: 200"
          />

          <Input
            name="perClientLimit"
            label="Bitta mijoz uchun limit (ixtiyoriy)"
            inputMode="numeric"
            placeholder="Masalan: 1"
          />
        </div>
      </SectionContainer>

      <FormActions
        isSubmitting={isSubmitting}
        cancelLabel="Bekor qilish"
        submitLabel="Saqlash"
        submittingLabel="Saqlanmoqda..."
        onCancel={onCancel}
        onSubmit={onSubmit}
      />
    </>
  );
}
