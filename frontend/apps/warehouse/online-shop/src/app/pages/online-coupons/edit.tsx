import {
  BackButton,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  fetchOnlineCouponById,
  updateOnlineCoupon,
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
  toDateInputValue,
  toFormNumberString,
} from './utils/online-coupon-form.utils';

export function OnlineCouponsEditPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ couponId: string }>();
  const toast = useToast();
  const couponId = Number(params.couponId);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadError, setLoadError] = useState<
    null | { type: 'network' | 'generic'; message: string }
  >(null);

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

  useEffect(() => {
    const controller = new AbortController();
    const loadCoupon = async () => {
      if (!Number.isInteger(couponId) || couponId <= 0) {
        setLoadError({ type: 'generic', message: "Promokod ID noto'g'ri" });
        setIsInitialLoading(false);
        return;
      }
      setIsInitialLoading(true);
      setLoadError(null);
      try {
        const payload = await fetchOnlineCouponById(couponId);
        if (controller.signal.aborted) return;
        setValue('code', String(payload.code ?? ''), { shouldDirty: false });
        setValue('name', String(payload.name ?? ''), { shouldDirty: false });
        setValue('discountType', payload.discountType, { shouldDirty: false });
        setValue('discountValue', String(payload.discountValue ?? ''), { shouldDirty: false });
        setValue('maxDiscountAmount', toFormNumberString(payload.maxDiscountAmount), { shouldDirty: false });
        setValue('minOrderAmount', toFormNumberString(payload.minOrderAmount), { shouldDirty: false });
        setValue('usageLimit', toFormNumberString(payload.usageLimit), { shouldDirty: false });
        setValue('perClientLimit', toFormNumberString(payload.perClientLimit), { shouldDirty: false });
        setValue('startsAt', toDateInputValue(payload.startsAt), { shouldDirty: false });
        setValue('endsAt', toDateInputValue(payload.endsAt), { shouldDirty: false });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        const message =
          error instanceof Error ? error.message : "Promokod ma'lumotini yuklab bo'lmadi";
        const isNetwork =
          error instanceof TypeError ||
          (error instanceof Error && /Failed to fetch|NetworkError|Load failed/i.test(error.message));
        setLoadError({ type: isNetwork ? 'network' : 'generic', message });
      } finally {
        setIsInitialLoading(false);
      }
    };

    void loadCoupon();
    return () => controller.abort();
  }, [couponId, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    clearErrors();
    const code = values.code.trim().toUpperCase();
    const discountValue = parseOptionalNumber(values.discountValue);
    const maxDiscountAmount = parseOptionalNumber(values.maxDiscountAmount);
    const minOrderAmount = parseOptionalNumber(values.minOrderAmount);
    const usageLimit = parseOptionalInteger(values.usageLimit);
    const perClientLimit = parseOptionalInteger(values.perClientLimit);
    const startsAt = values.startsAt?.trim() ? new Date(values.startsAt) : undefined;
    const endsAt = values.endsAt?.trim() ? new Date(values.endsAt) : undefined;

    if (!code) return setError('code', { type: 'required', message: 'Promokod kodi majburiy' });
    if (!Number.isFinite(discountValue) || Number(discountValue) <= 0) {
      return setError('discountValue', { type: 'validate', message: 'Qiymat 0 dan katta bo`lishi kerak' });
    }
    if (values.discountType === 'percent' && Number(discountValue) > 100) {
      return setError('discountValue', { type: 'validate', message: 'Foizli promokod 100 dan katta bo`lishi mumkin emas' });
    }
    if (maxDiscountAmount !== undefined && (!Number.isFinite(maxDiscountAmount) || maxDiscountAmount <= 0)) {
      return setError('maxDiscountAmount', { type: 'validate', message: 'Max chegirma summasi 0 dan katta bo`lishi kerak' });
    }
    if (minOrderAmount !== undefined && (!Number.isFinite(minOrderAmount) || minOrderAmount < 0)) {
      return setError('minOrderAmount', { type: 'validate', message: 'Minimal buyurtma summasi manfiy bo`lishi mumkin emas' });
    }
    if (usageLimit !== undefined && (!Number.isInteger(usageLimit) || usageLimit <= 0)) {
      return setError('usageLimit', { type: 'validate', message: 'Umumiy limit musbat butun son bo`lishi kerak' });
    }
    if (perClientLimit !== undefined && (!Number.isInteger(perClientLimit) || perClientLimit <= 0)) {
      return setError('perClientLimit', { type: 'validate', message: 'Mijoz limiti musbat butun son bo`lishi kerak' });
    }
    if (startsAt && endsAt && startsAt.getTime() > endsAt.getTime()) {
      setError('startsAt', { type: 'validate', message: 'Boshlanish vaqti tugash vaqtidan katta bo`lishi mumkin emas' });
      return setError('endsAt', { type: 'validate', message: 'Tugash vaqti boshlanish vaqtidan kichik bo`lishi mumkin emas' });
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
      await updateOnlineCoupon(couponId, payload);
      toast.success('Promokod yangilandi');
      navigate(couponsPath);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Promokodni yangilab bo'lmadi");
    }
  });

  if (isInitialLoading) return <GlobalLoadingState rows={2} />;
  if (loadError?.type === 'network') {
    return <GlobalNetworkErrorState onRetry={() => window.location.reload()} retryLabel="Qayta urinish" />;
  }
  if (loadError) {
    return <GlobalErrorState description={loadError.message} onRetry={() => window.location.reload()} retryLabel="Qayta urinish" />;
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Promokodni tahrirlash"
        description="Promokod ma'lumotlarini yangilang."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(couponsPath) },
          { label: 'Promokodlar', onClick: () => navigate(couponsPath) },
          { label: 'Tahrirlash' },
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
