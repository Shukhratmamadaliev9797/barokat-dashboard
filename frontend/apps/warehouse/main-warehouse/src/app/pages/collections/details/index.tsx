import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import { normalizeApiBaseUrl } from '../../books/create/services/inventory-add-book.api';

type CollectionItemRow = {
  id: number;
  bookVariantId: number;
  sortOrder: number;
};

type CollectionDisplayRow = {
  id: number;
  bookVariantId: number;
  name: string;
  category: string;
  itemType: string;
  itemTypeKey: 'book' | 'product';
  sortOrder: number;
};

type VariantDetailsResponse = {
  id: number;
  bookId: number;
  categoryId?: number | null;
  subCategoryId?: number | null;
};

type BookDetailsResponse = {
  id: number;
  title?: string | null;
  productName?: string | null;
  itemType?: 'book' | 'product' | string | null;
};

type CategoryResponse = {
  id: number;
  name?: string | null;
};

type CollectionDetailsResponse = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  itemType: 'book' | 'product';
  startsAt?: string | null;
  endsAt?: string | null;
  isActiveNow: boolean;
  itemCount: number;
  createdAt: string;
  updatedAt: string;
  items: CollectionItemRow[];
};

function formatDateTime(value?: string | null): string {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('uz-UZ');
}

function formatDateRange(from?: string | null, to?: string | null): string {
  const fromText = formatDateTime(from);
  const toText = formatDateTime(to);
  if (fromText === '-' && toText === '-') return 'Doimiy';
  if (fromText !== '-' && toText !== '-') return `${fromText} — ${toText}`;
  if (fromText !== '-') return `${fromText} dan`;
  return `${toText} gacha`;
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

export function CollectionsDetailPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { t } = useTranslation();
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<CollectionDetailsResponse | null>(null);
  const [displayRows, setDisplayRows] = useState<CollectionDisplayRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showToggleConfirm, setShowToggleConfirm] = useState(false);
  const [loadError, setLoadError] = useState<null | { type: 'network' | 'generic'; message: string }>(null);

  const id = Number(params.id);
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value && value !== key ? value : fallback;
  };

  const buildDisplayRows = async (
    items: CollectionItemRow[],
    signal?: AbortSignal,
  ): Promise<CollectionDisplayRow[]> => {
    if (!items.length) return [];

    const baseUrl = normalizeApiBaseUrl();
    const uniqueVariantIds = [...new Set(items.map((item) => item.bookVariantId))];

    const variantList = await Promise.all(
      uniqueVariantIds.map(async (variantId) => {
        const response = await fetch(`${baseUrl}/book-variants/${variantId}`, {
          credentials: 'include',
          signal,
        });
        if (!response.ok) {
          throw new Error(`Variant ma'lumotini yuklashda xatolik: #${variantId}`);
        }
        return (await response.json()) as VariantDetailsResponse;
      }),
    );

    const uniqueBookIds = [...new Set(variantList.map((variant) => Number(variant.bookId)).filter((value) => Number.isInteger(value) && value > 0))];
    const bookList = await Promise.all(
      uniqueBookIds.map(async (bookId) => {
        const response = await fetch(`${baseUrl}/books/${bookId}`, {
          credentials: 'include',
          signal,
        });
        if (!response.ok) {
          throw new Error(`Mahsulot ma'lumotini yuklashda xatolik: #${bookId}`);
        }
        return (await response.json()) as BookDetailsResponse;
      }),
    );

    const categoriesResponse = await fetch(`${baseUrl}/categories`, {
      credentials: 'include',
      signal,
    });
    const categoriesPayload = categoriesResponse.ok
      ? ((await categoriesResponse.json().catch(() => [])) as CategoryResponse[])
      : [];

    const variantById = new Map<number, VariantDetailsResponse>(
      variantList.map((variant) => [Number(variant.id), variant]),
    );
    const bookById = new Map<number, BookDetailsResponse>(
      bookList.map((book) => [Number(book.id), book]),
    );
    const categoryNameById = new Map<number, string>(
      (Array.isArray(categoriesPayload) ? categoriesPayload : [])
        .filter((category) => Number.isInteger(Number(category.id)) && Number(category.id) > 0)
        .map((category) => [Number(category.id), String(category.name ?? '').trim() || `#${category.id}`]),
    );

    return items.map((item) => {
      const variant = variantById.get(Number(item.bookVariantId));
      const book = variant ? bookById.get(Number(variant.bookId)) : undefined;
      const name =
        String(book?.productName ?? '').trim() ||
        String(book?.title ?? '').trim() ||
        `#${item.bookVariantId}`;
      const subCategoryName = Number(variant?.subCategoryId ?? 0)
        ? categoryNameById.get(Number(variant?.subCategoryId))
        : '';
      const mainCategoryName = Number(variant?.categoryId ?? 0)
        ? categoryNameById.get(Number(variant?.categoryId))
        : '';
      const category = subCategoryName || mainCategoryName || '-';
      const itemType =
        book?.itemType === 'product'
          ? 'Tovar'
          : book?.itemType === 'book'
            ? 'Kitob'
            : '-';
      const itemTypeKey: 'book' | 'product' =
        book?.itemType === 'product' ? 'product' : 'book';

      return {
        id: item.id,
        bookVariantId: item.bookVariantId,
        name,
        category,
        itemType,
        itemTypeKey,
        sortOrder: item.sortOrder,
      };
    });
  };

  const toggleCollectionEnabled = async () => {
    if (!data) return;
    const toggledAt = new Date().toISOString();
    const nextIsActiveNow = !data.isActiveNow;
    setIsToggling(true);
    try {
      const response = await fetch(`${normalizeApiBaseUrl()}/book-collections/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(
          nextIsActiveNow
            ? { startsAt: toggledAt, endsAt: null }
            : { endsAt: toggledAt },
        ),
      });
      if (!response.ok) {
        throw new Error(
          data.isActiveNow
            ? "Kolleksiyani o'chirishda xatolik yuz berdi"
            : "Kolleksiyani yoqishda xatolik yuz berdi",
        );
      }
      toast.success(
        nextIsActiveNow
          ? 'Kolleksiya qo‘lda yoqildi'
          : 'Kolleksiya qo‘lda o‘chirildi',
      );
      await loadData();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Kolleksiya holatini yangilashda xatolik yuz berdi",
      );
    } finally {
      setIsToggling(false);
    }
  };

  const deleteCollection = async () => {
    if (!data || isDeleting) return;
    setIsDeleting(true);
    try {
      const response = await fetch(
        `${normalizeApiBaseUrl()}/book-collections/${id}/hard-delete`,
        {
          method: 'DELETE',
          credentials: 'include',
        },
      );
      if (!response.ok) {
        throw new Error("Kolleksiyani o'chirishda xatolik yuz berdi");
      }
      toast.success("Kolleksiya o'chirildi");
      setShowDeleteConfirm(false);
      navigate('/main-warehouse/collections');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Kolleksiyani o'chirishda xatolik yuz berdi",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const loadData = async (signal?: AbortSignal) => {
    if (!Number.isInteger(id) || id <= 0) {
      setLoadError({ type: 'generic', message: "Kolleksiya ID noto'g'ri" });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError(null);
    try {
      const response = await fetch(`${normalizeApiBaseUrl()}/book-collections/${id}`, {
        credentials: 'include',
        signal,
      });
      if (!response.ok) {
        throw new Error("Kolleksiya ma'lumotini yuklashda xatolik yuz berdi");
      }
      const payload = (await response.json()) as CollectionDetailsResponse;
      if (signal?.aborted) return;
      setData(payload);
      const enrichedRows = await buildDisplayRows(payload.items ?? [], signal);
      if (signal?.aborted) return;
      setDisplayRows(enrichedRows);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      const message =
        error instanceof Error
          ? error.message
          : "Kolleksiya ma'lumotini yuklashda xatolik yuz berdi";
      const networkLike =
        error instanceof TypeError ||
        (error instanceof Error && /Failed to fetch|NetworkError|Load failed/i.test(error.message));
      setLoadError({ type: networkLike ? 'network' : 'generic', message });
      setData(null);
      setDisplayRows([]);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void loadData(controller.signal);
    return () => controller.abort();
  }, [id]);

  const itemColumns = useMemo(
    () => [
      {
        key: 'name',
        header: 'Nomi',
        renderCell: (row: CollectionDisplayRow) => (
          <Typography as="span" variant="label" tone="title">
            {row.name}
          </Typography>
        ),
      },
      {
        key: 'category',
        header: 'Kategoriya',
        renderCell: (row: CollectionDisplayRow) => (
          <Typography as="span" variant="label" tone="title">
            {row.category}
          </Typography>
        ),
      },
      {
        key: 'itemType',
        header: 'Tovar turi',
        renderCell: (row: CollectionDisplayRow) => (
          <Typography as="span" variant="label" tone="title">
            {row.itemType}
          </Typography>
        ),
      },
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
        description="Kolleksiya topilmadi"
        onRetry={() => void loadData()}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-5">
      <PageHeader
        title={data.name}
        description="Kolleksiya tafsilotlari"
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Kolleksiyalar', onClick: () => navigate('/main-warehouse/collections') },
          { label: data.name },
        ]}
        action={<BackButton onClick={() => navigate('/main-warehouse/collections')} />}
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
          onClick={() => navigate(`/main-warehouse/collections/${id}/edit`)}
        />
        <IconOutlineButton
          label={data.isActiveNow ? 'Nofaol qilish' : 'Faol qilish'}
          size="sm"
          disabled={isToggling}
          iconColor={data.isActiveNow ? 'var(--color-orange-accent)' : 'var(--color-green)'}
          icon={(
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
          )}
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
          <div className="md:col-span-2">
            <DetailCard label="Nomi" value={data.name} />
          </div>
          <DetailCard label="Holati" value={data.isActiveNow ? 'Faol' : 'Nofaol'} />
          <DetailCard label="Davr" value={formatDateRange(data.startsAt, data.endsAt)} />
        </div>
        {data.description ? (
          <div className="mt-3">
            <Typography variant="caption" tone="muted">
              {tr('common.comment', 'Izoh')}
            </Typography>
            <Typography variant="body">{data.description}</Typography>
          </div>
        ) : null}
      </SectionContainer>

      <div className="space-y-2">
        <Typography variant="label" tone="title">
          {tr('collections.boundProductsTitle', 'Kolleksiyaga biriktirilgan mahsulotlar')}
        </Typography>
        <InfoListTable<CollectionDisplayRow>
          rows={displayRows}
          columns={itemColumns}
          rowKey={(row) => row.id}
          isLoading={false}
          pageSize={12}
          usePagination
          showOrderColumn={false}
          emptyLabel="Kolleksiyaga mahsulot biriktirilmagan"
          onRowClick={(row) =>
            navigate(
              row.itemTypeKey === 'product'
                ? `/main-warehouse/products/${row.bookVariantId}`
                : `/main-warehouse/inventory/${row.bookVariantId}`,
            )
          }
        />
      </div>

      <ArchiveConfirmModal
        isOpen={showDeleteConfirm}
        isLoading={isDeleting}
        title="Kolleksiyani o'chirish"
        status="danger"
        message={`"${data.name}" kolleksiyasini o'chirmoqchimisiz?`}
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => {
          void deleteCollection();
        }}
      />

      <ArchiveConfirmModal
        isOpen={showToggleConfirm}
        isLoading={isToggling}
        title={data.isActiveNow ? 'Kolleksiyani nofaol qilish' : 'Kolleksiyani faol qilish'}
        status="warning"
        message={
          (() => {
            const label = `"${data.name}"`;
            const hasPeriod = Boolean(data.startsAt || data.endsAt);
            const isExpired = Boolean(
              data.endsAt && new Date(data.endsAt).getTime() < Date.now(),
            );

            if (data.isActiveNow) {
              return hasPeriod
                ? `${label} kolleksiyasini nofaol qilmoqchimisiz? Ogohlantirish: hozir nofaol qilsangiz, tugash vaqti hozirgi vaqtga belgilanadi.`
                : `${label} kolleksiyasini nofaol qilmoqchimisiz?`;
            }

            if (isExpired) {
              return `${label} kolleksiyasini faol qilmoqchimisiz? Ogohlantirish: faol qilsangiz, boshlanish vaqti hozirgi vaqtga belgilanadi. Tugash vaqtini tahrirlashda kiriting.`;
            }

            return `${label} kolleksiyasini faol qilmoqchimisiz?`;
          })()
        }
        cancelLabel="Bekor qilish"
        confirmLabel="Tasdiqlash"
        loadingLabel="Saqlanmoqda..."
        onClose={() => setShowToggleConfirm(false)}
        onConfirm={() => {
          setShowToggleConfirm(false);
          void toggleCollectionEnabled();
        }}
      />
    </section>
  );
}
