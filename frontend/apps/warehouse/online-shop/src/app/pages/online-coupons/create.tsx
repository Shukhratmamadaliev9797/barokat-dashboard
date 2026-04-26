import { BackButton, PageHeader, useToast } from '@frontend-nx2/ui';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  createOnlineCoupon,
  type CreateOnlineCouponInput,
} from './services/online-coupons.api';
import {
  onlineCouponCreateDefaultValues,
  type OnlineCouponCreateFormValues,
} from './types/online-coupon-create-form.types';
import { OnlineCouponCreateFormFields } from './components/online-coupon-create-form-fields';
import {
  parseOptionalInteger,
  parseOptionalNumber,
} from './utils/online-coupon-form.utils';

export function OnlineCouponsCreatePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const formMethods = useForm<OnlineCouponCreateFormValues>({
    defaultValues: onlineCouponCreateDefaultValues,
  });

  const {
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    watch,
    formState: { errors, isSubmitting },
  } = formMethods;

  const couponsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/coupons'
    : '/online-shop/coupons';

  const onSubmit = handleSubmit(async (values) => {
    clearErrors();

    const code = values.code.trim().toUpperCase();
    const discountValue = parseOptionalNumber(values.discountValue);
    const maxDiscountAmount = parseOptionalNumber(values.maxDiscountAmount);
    const minOrderAmount = parseOptionalNumber(values.minOrderAmount);
    const usageLimit = parseOptionalInteger(values.usageLimit);
    const perClientLimit = parseOptionalInteger(values.perClientLimit);

    if (!code) {
      setError('code', { type: 'required', message: 'Promokod kodi majburiy' });
      return;
    }

    if (!Number.isFinite(discountValue) || Number(discountValue) <= 0) {
      setError('discountValue', {
        type: 'validate',
        message: 'Qiymat 0 dan katta bo`lishi kerak',
      });
      return;
    }

    if (values.discountType === 'percent' && Number(discountValue) > 100) {
      setError('discountValue', {
        type: 'validate',
        message: 'Foizli promokod 100 dan katta bo`lishi mumkin emas',
      });
      return;
    }

    if (
      maxDiscountAmount !== undefined &&
      (!Number.isFinite(maxDiscountAmount) || maxDiscountAmount <= 0)
    ) {
      setError('maxDiscountAmount', {
        type: 'validate',
        message: 'Max chegirma summasi 0 dan katta bo`lishi kerak',
      });
      return;
    }

    if (
      minOrderAmount !== undefined &&
      (!Number.isFinite(minOrderAmount) || minOrderAmount < 0)
    ) {
      setError('minOrderAmount', {
        type: 'validate',
        message: 'Minimal buyurtma summasi manfiy bo`lishi mumkin emas',
      });
      return;
    }

    if (
      usageLimit !== undefined &&
      (!Number.isInteger(usageLimit) || usageLimit <= 0)
    ) {
      setError('usageLimit', {
        type: 'validate',
        message: 'Umumiy limit musbat butun son bo`lishi kerak',
      });
      return;
    }

    if (
      perClientLimit !== undefined &&
      (!Number.isInteger(perClientLimit) || perClientLimit <= 0)
    ) {
      setError('perClientLimit', {
        type: 'validate',
        message: 'Mijoz limiti musbat butun son bo`lishi kerak',
      });
      return;
    }

    const startsAt = values.startsAt?.trim() ? new Date(values.startsAt) : undefined;
    const endsAt = values.endsAt?.trim() ? new Date(values.endsAt) : undefined;
    if (startsAt && Number.isNaN(startsAt.getTime())) {
      setError('startsAt', { type: 'validate', message: "Boshlanish vaqti noto'g'ri" });
      return;
    }
    if (endsAt && Number.isNaN(endsAt.getTime())) {
      setError('endsAt', { type: 'validate', message: "Tugash vaqti noto'g'ri" });
      return;
    }
    if (startsAt && endsAt && startsAt.getTime() > endsAt.getTime()) {
      setError('startsAt', {
        type: 'validate',
        message: 'Boshlanish vaqti tugash vaqtidan katta bo`lishi mumkin emas',
      });
      setError('endsAt', {
        type: 'validate',
        message: 'Tugash vaqti boshlanish vaqtidan kichik bo`lishi mumkin emas',
      });
      return;
    }

    const payload: CreateOnlineCouponInput = {
      code,
      name: values.name.trim() || undefined,
      discountType: values.discountType,
      discountValue: Number(discountValue),
      maxDiscountAmount,
      minOrderAmount,
      usageLimit,
      perClientLimit,
      startsAt: startsAt ? startsAt.toISOString() : undefined,
      endsAt: endsAt ? endsAt.toISOString() : undefined,
    };

    try {
      await createOnlineCoupon(payload);
      toast.success('Promokod muvaffaqiyatli yaratildi');
      navigate(couponsPath);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Promokod yaratishda xatolik yuz berdi',
      );
    }
  });

  return (
    <section className="space-y-4">
      <PageHeader
        title="Yangi promokod"
        description="Yangi promokod ma'lumotlarini kiriting."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(couponsPath) },
          { label: 'Promokodlar', onClick: () => navigate(couponsPath) },
          { label: 'Yangi promokod' },
        ]}
        action={<BackButton onClick={() => navigate(couponsPath)} />}
      />

      <FormProvider {...formMethods}>
        <form className="space-y-5" onSubmit={onSubmit} autoComplete="off">
          <OnlineCouponCreateFormFields
            errors={errors}
            watch={watch}
            setValue={setValue}
            isSubmitting={isSubmitting}
            onCancel={() => navigate(couponsPath)}
            onSubmit={() => void onSubmit()}
          />
        </form>
      </FormProvider>
    </section>
  );
}
