import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  BackButton,
  ContainerCard,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  PageHeader,
  SectionContainer,
  StatusBadge,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import {
  deleteOnlineCoupon,
  fetchOnlineCouponById,
  setOnlineCouponActive,
  type OnlineCouponRow,
} from './services/online-coupons.api';

function formatDate(value?: string | null): string {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  const monthNames = [
    'Yanvar',
    'Fevral',
    'Mart',
    'Aprel',
    'May',
    'Iyun',
    'Iyul',
    'Avgust',
    'Sentabr',
    'Oktabr',
    'Noyabr',
    'Dekabr',
  ];
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}

function formatType(type: OnlineCouponRow['discountType']): string {
  return type === 'percent' ? 'Foiz (%)' : 'Pul summasi';
}

function formatValue(row: OnlineCouponRow): string {
  return row.discountType === 'percent'
    ? `${row.discountValue}%`
    : row.discountValue.toLocaleString('uz-UZ');
}

function formatNumber(value: number | null): string {
  if (value === null || value === undefined) return '-';
  return value.toLocaleString('uz-UZ');
}

function DetailCard({ label, value }: { label: string; value: string }) {
  return (
    <ContainerCard>
      <Typography as="span" variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography as="p" variant="label" tone="title">
        {value}
      </Typography>
    </ContainerCard>
  );
}

export function OnlineCouponsDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const params = useParams<{ couponId: string }>();
  const [data, setData] = useState<OnlineCouponRow | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showToggleConfirm, setShowToggleConfirm] = useState(false);
  const [loadError, setLoadError] = useState<
    null | { type: 'network' | 'generic'; message: string }
  >(null);

  const couponId = Number(params.couponId);
  const couponsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/coupons'
    : '/online-shop/coupons';

  const loadData = async (signal?: AbortSignal) => {
    if (!Number.isInteger(couponId) || couponId <= 0) {
      setLoadError({ type: 'generic', message: "Promokod ID noto'g'ri" });
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setLoadError(null);
    try {
      const payload = await fetchOnlineCouponById(couponId);
      if (signal?.aborted) return;
      setData(payload);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      const message =
        error instanceof Error ? error.message : "Promokod ma'lumotini yuklab bo'lmadi";
      const isNetwork =
        error instanceof TypeError ||
        (error instanceof Error &&
          /Failed to fetch|NetworkError|Load failed|HTTP 5\d{2}/i.test(error.message));
      setLoadError({ type: isNetwork ? 'network' : 'generic', message });
      setData(null);
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void loadData(controller.signal);
    return () => controller.abort();
  }, [couponId]);

  const handleDelete = async () => {
    if (!data || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteOnlineCoupon(data.id);
      toast.success("Promokod o'chirildi");
      setShowDeleteConfirm(false);
      navigate(couponsPath);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Promokodni o'chirib bo`lmadi",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!data || isTogglingStatus) return;
    const nextStatus = !data.isActiveNow;
    setIsTogglingStatus(true);
    try {
      await setOnlineCouponActive(data.id, nextStatus);
      toast.success(
        nextStatus ? 'Promokod faollashtirildi' : 'Promokod nofaollashtirildi',
      );
      setShowToggleConfirm(false);
      await loadData();
    } catch {
      toast.error("Promokod holatini yangilab bo'lmadi");
    } finally {
      setIsTogglingStatus(false);
    }
  };

  if (isLoading) return <GlobalLoadingState rows={2} />;
  if (loadError?.type === 'network') {
    return <GlobalNetworkErrorState onRetry={() => void loadData()} retryLabel="Qayta urinish" />;
  }
  if (loadError) {
    return (
      <GlobalErrorState
        description={loadError.message}
        onRetry={() => void loadData()}
        retryLabel="Qayta urinish"
      />
    );
  }
  if (!data) {
    return (
      <GlobalErrorState
        description="Promokod topilmadi"
        onRetry={() => void loadData()}
        retryLabel="Qayta urinish"
      />
    );
  }

  const pageTitle = data.name?.trim() || data.code || `Promokod #${data.id}`;
  const activeNow = data.isActiveNow;

  return (
    <section className="space-y-5">
      <PageHeader
        title={pageTitle}
        titleBadge={(
          <StatusBadge
            status={activeNow ? 'approved' : 'cancelled'}
            label={activeNow ? 'Faol' : 'Nofaol'}
          />
        )}
        description="Promokod tafsilotlari"
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(couponsPath) },
          { label: 'Promokodlar', onClick: () => navigate(couponsPath) },
          { label: pageTitle },
        ]}
        action={<BackButton onClick={() => navigate(couponsPath)} />}
      />

      <div className="flex w-full flex-wrap items-center justify-end gap-2">
        <IconOutlineButton
          size="sm"
          label="Tahrirlash"
          iconColor="var(--color-cyan-accent)"
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M4 20h4l10-10-4-4L4 16v4Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          onClick={() => navigate(`${couponsPath}/${data.id}/edit`)}
        />
        <IconOutlineButton
          size="sm"
          label={activeNow ? 'Nofaol qilish' : 'Faol qilish'}
          iconColor={activeNow ? 'var(--color-orange-accent)' : 'var(--color-green)'}
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M12 3v9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.4 6.4a8 8 0 1 0 11.2 0"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          onClick={() => setShowToggleConfirm(true)}
        />
        <IconOutlineButton
          size="sm"
          label="O'chirish"
          iconColor="var(--color-red)"
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M3 6h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 6V4h8v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19 6l-1 14H6L5 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          onClick={() => setShowDeleteConfirm(true)}
        />
      </div>

      <SectionContainer label="Asosiy ma'lumotlar">
        <div className="grid gap-3 md:grid-cols-2">
          <DetailCard label="Promokod kodi" value={data.code || data.normalizedCode || '-'} />
          <DetailCard label="Promokod nomi" value={data.name || '-'} />
          <DetailCard label="Chegirma turi" value={formatType(data.discountType)} />
          <DetailCard label="Qiymat" value={formatValue(data)} />
          <DetailCard label="Boshlanish vaqti" value={formatDate(data.startsAt)} />
          <DetailCard label="Tugash vaqti" value={formatDate(data.endsAt)} />
        </div>
      </SectionContainer>

      <SectionContainer label="Qo'shimcha shartlar">
        <div className="grid gap-3 md:grid-cols-2">
          <DetailCard label="Max chegirma summasi" value={formatNumber(data.maxDiscountAmount)} />
          <DetailCard label="Minimal buyurtma summasi" value={formatNumber(data.minOrderAmount)} />
          <DetailCard label="Umumiy limit" value={formatNumber(data.usageLimit)} />
          <DetailCard label="Mijoz limiti" value={formatNumber(data.perClientLimit)} />
        </div>
      </SectionContainer>

      <ArchiveConfirmModal
        isOpen={showDeleteConfirm}
        isLoading={isDeleting}
        title="Promokodni o'chirish"
        status="danger"
        message={`"${data.name?.trim() || data.code || `Promokod #${data.id}`}" promokodni o'chirmoqchimisiz?`}
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => {
          void handleDelete();
        }}
      />

      <ArchiveConfirmModal
        isOpen={showToggleConfirm}
        isLoading={isTogglingStatus}
        title={activeNow ? 'Promokodni nofaol qilish' : 'Promokodni faol qilish'}
        status="warning"
        message={
          activeNow
            ? `"${data.name?.trim() || data.code || `Promokod #${data.id}`}" promokodni nofaol qilmoqchimisiz?`
            : `"${data.name?.trim() || data.code || `Promokod #${data.id}`}" promokodni faol qilmoqchimisiz?`
        }
        cancelLabel="Bekor qilish"
        confirmLabel="Tasdiqlash"
        loadingLabel="Saqlanmoqda..."
        onClose={() => setShowToggleConfirm(false)}
        onConfirm={() => {
          void handleToggleStatus();
        }}
      />
    </section>
  );
}
