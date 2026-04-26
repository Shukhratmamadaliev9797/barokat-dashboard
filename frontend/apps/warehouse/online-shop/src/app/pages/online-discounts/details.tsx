import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  ArchiveConfirmModal,
  BackButton,
  ContainerCard,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  InfoListTable,
  PageHeader,
  SectionContainer,
  StatusBadge,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import {
  deleteOnlineDiscount,
  fetchOnlineDiscountById,
  setOnlineDiscountActive,
  type OnlineDiscountRow,
} from './services/online-discounts.api';

type DiscountVariantDetailRow = {
  id: number;
  name: string;
  currentStock: string;
  wholesalePrice: string;
  wholesaleDiscountPrice: string;
  salePrice: string;
  saleDiscountPrice: string;
  retailPrice: string;
  retailDiscountPrice: string;
};

type BookVariantSearchRow = {
  id: number;
  title?: string | null;
  productName?: string | null;
  itemType: 'book' | 'product';
  currentStock?: number | string | null;
  wholesalePrice?: number | string | null;
  salePrice?: number | string | null;
  retailPrice?: number | string | null;
  price?: number | string | null;
};

type ResolveOnlineDiscountResponse = {
  finalPrice?: number | null;
};

function gatewayApiBase() {
  return (import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
}
const BOOK_VARIANTS_PAGE_SIZE = 50;

function formatDateTime(value?: string | null): string {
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

function formatPeriod(startsAt?: string | null, endsAt?: string | null): string {
  if (!startsAt && !endsAt) return 'Doimiy';
  const startLabel = startsAt ? formatDateTime(startsAt) : '...';
  const endLabel = endsAt ? formatDateTime(endsAt) : '...';
  return `${startLabel} - ${endLabel}`;
}

function formatDiscountType(type: OnlineDiscountRow['discountType']): string {
  if (type === 'percent') return 'Foiz (%)';
  if (type === 'fixed_amount') return 'Pul summasi';
  return 'Yangi narx';
}

function formatDiscountValue(row: OnlineDiscountRow): string {
  return row.discountType === 'percent'
    ? `${row.discountValue}%`
    : row.discountValue.toLocaleString('uz-UZ');
}

function toDisplayNumber(value: unknown): string {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string'
        ? Number(value)
        : Number.NaN;
  if (!Number.isFinite(parsed)) return '-';
  return parsed.toLocaleString('uz-UZ').replace(/\u00A0/g, ' ');
}

function toDisplayPrice(value: unknown): string {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string'
        ? Number(value)
        : Number.NaN;
  if (!Number.isFinite(parsed)) return '-';
  const formatted = Math.round(parsed).toLocaleString('uz-UZ').replace(/\u00A0/g, ' ');
  return `${formatted} so'm`;
}

function toNumberOrNull(value: unknown): number | null {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string'
        ? Number(value)
        : Number.NaN;
  return Number.isFinite(parsed) ? parsed : null;
}

async function resolveDiscountedPrice(params: {
  baseUrl: string;
  bookVariantId: number;
  basePrice: number;
  signal?: AbortSignal;
}): Promise<number | null> {
  const query = new URLSearchParams();
  query.set('bookVariantId', String(params.bookVariantId));
  query.set('basePrice', String(params.basePrice));

  const response = await fetch(
    `${params.baseUrl}/online-discounts/public/resolve?${query.toString()}`,
    {
      credentials: 'include',
      headers: { Accept: 'application/json' },
      signal: params.signal,
    },
  );
  if (!response.ok) return null;
  const payload = (await response.json().catch(() => null)) as
    | ResolveOnlineDiscountResponse
    | null;
  const finalPrice = toNumberOrNull(payload?.finalPrice);
  return finalPrice === null ? null : Math.max(0, finalPrice);
}

function calcDiscountPrice(
  basePrice: number | null,
  discountType: OnlineDiscountRow['discountType'],
  discountValue: number,
): number | null {
  if (basePrice === null) return null;
  if (!Number.isFinite(discountValue) || discountValue <= 0) return basePrice;

  if (discountType === 'percent') {
    return Math.max(0, basePrice - (basePrice * discountValue) / 100);
  }
  if (discountType === 'fixed_amount') {
    return Math.max(0, basePrice - discountValue);
  }
  return Math.max(0, discountValue);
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

export function OnlineDiscountsDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const toast = useToast();
  const params = useParams<{ discountId: string }>();
  const [data, setData] = useState<OnlineDiscountRow | null>(null);
  const [variantRows, setVariantRows] = useState<DiscountVariantDetailRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showToggleConfirm, setShowToggleConfirm] = useState(false);
  const [loadError, setLoadError] = useState<
    null | { type: 'network' | 'generic'; message: string }
  >(null);

  const discountId = Number(params.discountId);
  const discountsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/discounts'
    : '/online-shop/discounts';
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value && value !== key ? value : fallback;
  };

  const buildVariantRows = async (
    bookVariantIds: number[],
    discountType: OnlineDiscountRow['discountType'],
    discountValue: number,
    signal?: AbortSignal,
  ): Promise<DiscountVariantDetailRow[]> => {
    if (!bookVariantIds.length) return [];

    const baseUrl = gatewayApiBase();
    const uniqueVariantIds = [...new Set(bookVariantIds)]
      .map((value) => Number(value))
      .filter((value) => Number.isInteger(value) && value > 0);

    const allRows: BookVariantSearchRow[] = [];
    let offset = 0;
    while (true) {
      const params = new URLSearchParams();
      params.set('limit', String(BOOK_VARIANTS_PAGE_SIZE));
      params.set('offset', String(offset));
      params.set('hasIncoming', 'false');

      const response = await fetch(`${baseUrl}/book-variants/search?${params.toString()}`, {
        credentials: 'include',
        signal,
      });
      if (!response.ok) {
        throw new Error("Variantlar ro'yxatini yuklashda xatolik yuz berdi");
      }

      const payload = (await response.json().catch(() => [])) as BookVariantSearchRow[];
      const currentPageRows = Array.isArray(payload) ? payload : [];
      allRows.push(...currentPageRows);
      if (currentPageRows.length < BOOK_VARIANTS_PAGE_SIZE) break;
      offset += BOOK_VARIANTS_PAGE_SIZE;
    }

    const variantById = new Map<number, BookVariantSearchRow>(
      allRows.map((row) => [Number(row.id), row]),
    );

    const discountedPriceByVariantId = new Map<number, number | null>();
    const wholesaleDiscountByVariantId = new Map<number, number | null>();
    const saleDiscountByVariantId = new Map<number, number | null>();
    const retailDiscountByVariantId = new Map<number, number | null>();
    await Promise.all(
      uniqueVariantIds.map(async (bookVariantId) => {
        const variant = variantById.get(bookVariantId);
        const resolveOne = async (basePrice: number | null): Promise<number | null> => {
          if (basePrice === null) return null;
          try {
            const resolved = await resolveDiscountedPrice({
              baseUrl,
              bookVariantId,
              basePrice,
              signal,
            });
            return resolved ?? calcDiscountPrice(basePrice, discountType, Number(discountValue));
          } catch {
            return calcDiscountPrice(basePrice, discountType, Number(discountValue));
          }
        };

        const wholesaleBasePrice = toNumberOrNull(variant?.wholesalePrice ?? null);
        const saleBasePrice = toNumberOrNull(variant?.salePrice ?? variant?.price ?? null);
        const retailBasePrice = toNumberOrNull(variant?.retailPrice ?? null);

        const [wholesaleDiscount, saleDiscount, retailDiscount] = await Promise.all([
          resolveOne(wholesaleBasePrice),
          resolveOne(saleBasePrice),
          resolveOne(retailBasePrice),
        ]);

        wholesaleDiscountByVariantId.set(bookVariantId, wholesaleDiscount);
        saleDiscountByVariantId.set(bookVariantId, saleDiscount);
        retailDiscountByVariantId.set(bookVariantId, retailDiscount);
        discountedPriceByVariantId.set(bookVariantId, retailDiscount);
      }),
    );

    return uniqueVariantIds.map((bookVariantId, index) => {
      const variant = variantById.get(bookVariantId);
      const name =
        String(variant?.productName ?? '').trim() ||
        String(variant?.title ?? '').trim() ||
        `#${bookVariantId}`;
      const wholesaleBasePrice = toNumberOrNull(variant?.wholesalePrice ?? null);
      const saleBasePrice = toNumberOrNull(variant?.salePrice ?? variant?.price ?? null);
      const retailBasePrice = toNumberOrNull(variant?.retailPrice ?? null);

      return {
        id: index + 1,
        name,
        currentStock: toDisplayNumber(variant?.currentStock),
        wholesalePrice: toDisplayPrice(wholesaleBasePrice),
        wholesaleDiscountPrice: toDisplayPrice(
          wholesaleDiscountByVariantId.get(bookVariantId) ?? null,
        ),
        salePrice: toDisplayPrice(saleBasePrice),
        saleDiscountPrice: toDisplayPrice(saleDiscountByVariantId.get(bookVariantId) ?? null),
        retailPrice: toDisplayPrice(retailBasePrice),
        retailDiscountPrice: toDisplayPrice(
          retailDiscountByVariantId.get(bookVariantId) ?? discountedPriceByVariantId.get(bookVariantId) ?? null,
        ),
      };
    });
  };

  const loadData = async (signal?: AbortSignal) => {
    if (!Number.isInteger(discountId) || discountId <= 0) {
      setLoadError({ type: 'generic', message: "Chegirma ID noto'g'ri" });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError(null);
    try {
      const payload = await fetchOnlineDiscountById(discountId);
      if (signal?.aborted) return;
      setData(payload);
      const rows = await buildVariantRows(
        payload.bookVariantIds,
        payload.discountType,
        payload.discountValue,
        signal,
      );
      if (signal?.aborted) return;
      setVariantRows(rows);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      const message =
        error instanceof Error ? error.message : "Chegirma ma'lumotini yuklab bo'lmadi";
      const networkLike =
        error instanceof TypeError ||
        (error instanceof Error &&
          /Failed to fetch|NetworkError|Load failed|HTTP 5\d{2}/i.test(error.message));
      setLoadError({ type: networkLike ? 'network' : 'generic', message });
      setData(null);
      setVariantRows([]);
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void loadData(controller.signal);
    return () => controller.abort();
  }, [discountId]);

  const handleDelete = async () => {
    if (!data || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteOnlineDiscount(data.id);
      toast.success("Chegirma o'chirildi");
      setShowDeleteConfirm(false);
      navigate(discountsPath);
    } catch {
      toast.error("Chegirmani o'chirib bo`lmadi");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!data || isTogglingStatus) return;
    const nextStatus = !data.isActiveNow;
    setIsTogglingStatus(true);
    try {
      await setOnlineDiscountActive(data.id, nextStatus);
      toast.success(nextStatus ? 'Chegirma faollashtirildi' : 'Chegirma nofaollashtirildi');
      setShowToggleConfirm(false);
      await loadData();
    } catch {
      toast.error("Chegirma holatini yangilab bo'lmadi");
    } finally {
      setIsTogglingStatus(false);
    }
  };

  const variantColumns = useMemo(
    () => [
      { key: 'name', header: 'Nomi' },
      { key: 'currentStock', header: 'Qoldiq' },
      { key: 'wholesalePrice', header: 'Ulgurji narx' },
      { key: 'wholesaleDiscountPrice', header: 'Ulgurji chegirma narxi' },
      { key: 'salePrice', header: 'Sotuv narxi' },
      { key: 'saleDiscountPrice', header: 'Sotuv chegirma narxi' },
      { key: 'retailPrice', header: 'Chakana narx' },
      { key: 'retailDiscountPrice', header: 'Chakana chegirma narxi' },
    ],
    [],
  );

  if (isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (loadError) {
    if (loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={() => void loadData()}
          retryLabel="Qayta urinish"
        />
      );
    }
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
        description="Chegirma topilmadi"
        onRetry={() => void loadData()}
        retryLabel="Qayta urinish"
      />
    );
  }

  const pageTitle = data.name?.trim() ? data.name : `Chegirma #${data.id}`;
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
        description="Chegirma tafsilotlari"
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(discountsPath) },
          { label: 'Chegirmalar', onClick: () => navigate(discountsPath) },
          { label: pageTitle },
        ]}
        action={<BackButton onClick={() => navigate(discountsPath)} />}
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
          onClick={() => navigate(`${discountsPath}/${data.id}/edit`)}
        />
        <IconOutlineButton
          size="sm"
          label={data.isActiveNow ? 'Nofaol qilish' : 'Faol qilish'}
          iconColor={data.isActiveNow ? 'var(--color-orange-accent)' : 'var(--color-green)'}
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
        <div className="space-y-3">
          <DetailCard label="Nomi" value={data.name?.trim() || '-'} />
          <div className="grid gap-3 md:grid-cols-3">
            <DetailCard label="Chegirma turi" value={formatDiscountType(data.discountType)} />
            <DetailCard label="Qiymat" value={formatDiscountValue(data)} />
            <DetailCard label="Davri" value={formatPeriod(data.startsAt, data.endsAt)} />
          </div>
        </div>
      </SectionContainer>

      <div className="space-y-2">
        <Typography variant="label" tone="title">
          {tr('onlineDiscounts.boundProductsTitle', "Biriktirilgan mahsulotlar ro'yxati")}
        </Typography>
        <InfoListTable<DiscountVariantDetailRow>
          rows={variantRows}
          columns={variantColumns}
          rowKey={(row) => row.id}
          isLoading={false}
          pageSize={12}
          usePagination
          showOrderColumn={false}
          emptyLabel="Chegirmaga mahsulot biriktirilmagan"
        />
      </div>

      <ArchiveConfirmModal
        isOpen={showDeleteConfirm}
        isLoading={isDeleting}
        title="Chegirmani o'chirish"
        status="danger"
        message={`"${data.name?.trim() || `Chegirma #${data.id}`}" chegirmani o'chirmoqchimisiz?`}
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
        title={data.isActiveNow ? 'Chegirmani nofaol qilish' : 'Chegirmani faol qilish'}
        status="warning"
        message={
          (() => {
            const label = `"${data.name?.trim() || `Chegirma #${data.id}`}"`;
            const hasPeriod = Boolean(data.startsAt || data.endsAt);
            const isExpired = Boolean(
              data.endsAt && new Date(data.endsAt).getTime() < Date.now(),
            );

            if (data.isActiveNow) {
              return hasPeriod
                ? `${label} chegirmani nofaol qilmoqchimisiz? Ogohlantirish: hozir nofaol qilsangiz, tugash vaqti hozirgi vaqtga belgilanadi.`
                : `${label} chegirmani nofaol qilmoqchimisiz?`;
            }

            if (isExpired) {
              return `${label} chegirmani faol qilmoqchimisiz? Ogohlantirish: faol qilsangiz, boshlanish vaqti hozirgi vaqtga belgilanadi. Tugash vaqtini tahrirlashda kiriting.`;
            }

            return `${label} chegirmani faol qilmoqchimisiz?`;
          })()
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
