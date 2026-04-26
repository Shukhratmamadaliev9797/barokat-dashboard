import {
  BackButton,
  DateInput,
  FormActions,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  Input,
  InventoryProductSearchModal,
  PageHeader,
  SectionContainer,
  SelectInput,
  Typography,
  filterControlStyle,
  useToast,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  fetchOnlineDiscountById,
  updateOnlineDiscount,
  type CreateOnlineDiscountInput,
} from './services/online-discounts.api';
import type { InfoListTableColumn } from '@frontend-nx2/ui';

type OnlineDiscountEditFormValues = {
  bookVariantIds: string;
  name: string;
  discountType: 'percent' | 'fixed_amount' | 'fixed_price';
  discountValue: string;
  startsAt: string;
  endsAt: string;
};

type DiscountProductPreviewRow = {
  id: number;
  name: string;
  category: string;
  itemType: string;
  itemTypeKey: 'book' | 'product';
  mainCategoryId?: number | null;
  subCategoryId?: number | null;
  barcode?: string | null;
  code?: string | null;
  currentStock?: number | string | null;
  wholesalePrice?: number | string | null;
  salePrice?: number | string | null;
  retailPrice?: number | string | null;
  price?: number | string | null;
};

type BookVariantSearchRow = {
  id: number;
  title?: string | null;
  productName?: string | null;
  categoryId?: number | null;
  categoryName?: string | null;
  subCategoryId?: number | null;
  subCategoryName?: string | null;
  itemType: 'book' | 'product';
  barcode?: string | null;
  code?: string | null;
  currentStock?: number | string | null;
  wholesalePrice?: number | string | null;
  salePrice?: number | string | null;
  retailPrice?: number | string | null;
  price?: number | string | null;
};

const BOOK_VARIANTS_PAGE_SIZE = 50;
const gatewayApiBase = () =>
  (import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').replace(/\/$/, '');

function toDateInputValue(value?: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function OnlineDiscountsEditPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ discountId: string }>();
  const toast = useToast();
  const { t } = useTranslation();
  const discountId = Number(params.discountId);
  const [nameFilter, setNameFilter] = useState('');
  const [modalCategoryId, setModalCategoryId] = useState('');
  const [categoryOptions, setCategoryOptions] = useState<
    Array<{ value: string; label: string }>
  >([{ value: '', label: 'Barcha kategoriyalar' }]);
  const [isProductSearchOpen, setIsProductSearchOpen] = useState(false);
  const [searchMode, setSearchMode] = useState<'code' | 'name' | 'qrcode'>('name');
  const [selectedPreviewRowKeys, setSelectedPreviewRowKeys] = useState<
    Array<string | number>
  >([]);
  const [modalSelectedIds, setModalSelectedIds] = useState<number[]>([]);
  const [previewRows, setPreviewRows] = useState<DiscountProductPreviewRow[]>([]);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadError, setLoadError] = useState<
    null | { type: 'network' | 'generic'; message: string }
  >(null);

  const formMethods = useForm<OnlineDiscountEditFormValues>({
    defaultValues: {
      bookVariantIds: '',
      name: '',
      discountType: 'percent',
      discountValue: '',
      startsAt: '',
      endsAt: '',
    },
  });

  const {
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    watch,
    formState: { errors, isSubmitting },
  } = formMethods;

  const discountsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/discounts'
    : '/online-shop/discounts';
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value && value !== key ? value : fallback;
  };

  const previewColumns: InfoListTableColumn<DiscountProductPreviewRow>[] = [
    { key: 'name', header: 'Nomi' },
    { key: 'category', header: 'Kategoriya' },
    { key: 'itemType', header: 'Tovar turi' },
    {
      key: 'actions',
      header: 'Amallar',
      width: '92px',
      renderCell: (row) => (
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:brightness-110"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
            color: 'var(--color-red)',
          }}
          aria-label={`selected-row-delete-${row.id}`}
          title="O'chirish"
          onClick={(event) => {
            event.stopPropagation();
            setSelectedPreviewRowKeys((prev) =>
              prev.filter((key) => Number(key) !== row.id),
            );
            setValue('bookVariantIds', '', {
              shouldDirty: true,
              shouldTouch: true,
              shouldValidate: true,
            });
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      ),
    },
  ];

  const discountTypeOptions = [
    { value: 'percent', label: 'Foiz (%)' },
    { value: 'fixed_amount', label: 'Pul summasi' },
    { value: 'fixed_price', label: 'Yangi narx' },
  ];

  const selectedVariantIds = useMemo(
    () =>
      selectedPreviewRowKeys
        .map((key) => Number(key))
        .filter((value) => Number.isInteger(value) && value > 0),
    [selectedPreviewRowKeys],
  );

  const selectedRows = useMemo(() => {
    const selectedIds = new Set(selectedVariantIds);
    return previewRows.filter((row) => selectedIds.has(row.id));
  }, [previewRows, selectedVariantIds]);

  const productSearchItems = useMemo(() => {
    const selectedCategoryId = Number(modalCategoryId);
    const hasCategoryFilter =
      modalCategoryId !== '' &&
      Number.isInteger(selectedCategoryId) &&
      selectedCategoryId > 0;
    const filtered = hasCategoryFilter
      ? previewRows.filter(
          (row) =>
            Number(row.mainCategoryId ?? 0) === selectedCategoryId ||
            Number(row.subCategoryId ?? 0) === selectedCategoryId,
        )
      : previewRows;
    return filtered.map((row) => ({
      id: row.id,
      title: row.name,
      categoryName: row.category,
      itemType: row.itemTypeKey,
      barcode: row.barcode ?? undefined,
      code: row.code ?? undefined,
      currentStock: row.currentStock ?? undefined,
      wholesalePrice: row.wholesalePrice ?? undefined,
      salePrice: row.salePrice ?? undefined,
      retailPrice: row.retailPrice ?? undefined,
      price: row.price ?? undefined,
    }));
  }, [modalCategoryId, previewRows]);

  useEffect(() => {
    const controller = new AbortController();
    const loadDiscount = async () => {
      if (!Number.isInteger(discountId) || discountId <= 0) {
        setLoadError({ type: 'generic', message: "Chegirma ID noto'g'ri" });
        setIsInitialLoading(false);
        return;
      }
      setIsInitialLoading(true);
      setLoadError(null);
      try {
        const payload = await fetchOnlineDiscountById(discountId);
        if (controller.signal.aborted) return;
        setValue('name', String(payload.name ?? ''), { shouldDirty: false });
        setValue('discountType', payload.discountType, { shouldDirty: false });
        setValue('discountValue', String(payload.discountValue ?? ''), { shouldDirty: false });
        setValue('startsAt', toDateInputValue(payload.startsAt), { shouldDirty: false });
        setValue('endsAt', toDateInputValue(payload.endsAt), { shouldDirty: false });
        const variantIds = Array.isArray(payload.bookVariantIds)
          ? payload.bookVariantIds
          : payload.bookVariantId
            ? [payload.bookVariantId]
            : [];
        setSelectedPreviewRowKeys(variantIds);
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        const message =
          error instanceof Error
            ? error.message
            : "Chegirma ma'lumotini yuklashda xatolik yuz berdi";
        const networkLike =
          error instanceof TypeError ||
          (error instanceof Error && /Failed to fetch|NetworkError|Load failed/i.test(error.message));
        setLoadError({ type: networkLike ? 'network' : 'generic', message });
      } finally {
        setIsInitialLoading(false);
      }
    };
    void loadDiscount();
    return () => controller.abort();
  }, [discountId, setValue]);

  useEffect(() => {
    const controller = new AbortController();
    const loadCategories = async () => {
      try {
        const response = await fetch(`${gatewayApiBase()}/categories`, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (!response.ok) return;
        const payload = (await response.json().catch(() => [])) as Array<{
          id?: number;
          name?: string;
          parentId?: number | null;
        }>;
        const mapped = (Array.isArray(payload) ? payload : [])
          .filter((item) => Number.isInteger(Number(item.id)) && Number(item.id) > 0)
          .map((item) => {
            const id = Number(item.id);
            const name = String(item.name ?? '').trim() || `#${id}`;
            const isSubCategory =
              Number.isInteger(Number(item.parentId)) && Number(item.parentId) > 0;
            return {
              value: String(id),
              label: isSubCategory ? `— ${name}` : name,
            };
          });
        setCategoryOptions([{ value: '', label: 'Barcha kategoriyalar' }, ...mapped]);
      } catch {
        setCategoryOptions([{ value: '', label: 'Barcha kategoriyalar' }]);
      }
    };
    void loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const loadRows = async () => {
      setIsPreviewLoading(true);
      try {
        const normalizedNameFilter = nameFilter.trim();
        const allRows: BookVariantSearchRow[] = [];
        let offset = 0;

        while (true) {
          const params = new URLSearchParams();
          if (normalizedNameFilter) params.set('q', normalizedNameFilter);
          params.set('limit', String(BOOK_VARIANTS_PAGE_SIZE));
          params.set('offset', String(offset));
          params.set('hasIncoming', 'false');

          const response = await fetch(
            `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
            {
              credentials: 'include',
              signal: controller.signal,
            },
          );

          if (!response.ok) {
            throw new Error("Variantlar ro'yxatini yuklashda xatolik yuz berdi");
          }

          const payload = (await response.json().catch(() => [])) as BookVariantSearchRow[];
          const currentPageRows = Array.isArray(payload) ? payload : [];
          allRows.push(...currentPageRows);

          if (currentPageRows.length < BOOK_VARIANTS_PAGE_SIZE) break;
          offset += BOOK_VARIANTS_PAGE_SIZE;
        }

        setPreviewRows(
          allRows.map<DiscountProductPreviewRow>((item) => ({
            id: item.id,
            name:
              (item.productName ?? '').trim() ||
              (item.title ?? '').trim() ||
              `#${item.id}`,
            category: item.subCategoryName || item.categoryName || '-',
            itemType: item.itemType === 'product' ? 'Tovar' : 'Kitob',
            itemTypeKey: item.itemType,
            mainCategoryId: item.categoryId ?? null,
            subCategoryId: item.subCategoryId ?? null,
            barcode: item.barcode ?? null,
            code: item.code ?? null,
            currentStock: item.currentStock ?? null,
            wholesalePrice: item.wholesalePrice ?? null,
            salePrice: item.salePrice ?? null,
            retailPrice: item.retailPrice ?? null,
            price: item.price ?? null,
          })),
        );
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setPreviewRows([]);
        toast.error(
          error instanceof Error
            ? error.message
            : "Variantlar ro'yxatini yuklashda xatolik yuz berdi",
        );
      } finally {
        setIsPreviewLoading(false);
      }
    };

    void loadRows();
    return () => controller.abort();
  }, [nameFilter, toast]);

  useEffect(() => {
    setValue('bookVariantIds', selectedVariantIds.join(','), {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  }, [selectedVariantIds, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    clearErrors();

    const discountValue = Number(values.discountValue);

    if (selectedVariantIds.length === 0) {
      setError('bookVariantIds', {
        type: 'validate',
        message: "Kamida bitta mahsulot tanlanishi kerak",
      });
      return;
    }

    if (!(discountValue > 0)) {
      setError('discountValue', {
        type: 'validate',
        message: 'Chegirma qiymati 0 dan katta bo`lishi kerak',
      });
      return;
    }

    const startsAt = values.startsAt?.trim() ? new Date(values.startsAt) : undefined;
    const endsAt = values.endsAt?.trim() ? new Date(values.endsAt) : undefined;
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

    const payload: CreateOnlineDiscountInput = {
      bookVariantIds: selectedVariantIds,
      name: values.name.trim() || undefined,
      discountType: values.discountType,
      discountValue,
      startsAt: startsAt ? startsAt.toISOString() : undefined,
      endsAt: endsAt ? endsAt.toISOString() : undefined,
    };

    try {
      await updateOnlineDiscount(discountId, payload);
      toast.success('Chegirma muvaffaqiyatli yangilandi');
      navigate(discountsPath);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Chegirmani yangilashda xatolik yuz berdi',
      );
    }
  });

  if (isInitialLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (loadError) {
    if (loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={() => window.location.reload()}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={loadError.message}
        onRetry={() => window.location.reload()}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Chegirmani tahrirlash"
        description="Chegirma ma'lumotlarini yangilang."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(discountsPath) },
          { label: 'Chegirmalar', onClick: () => navigate(discountsPath) },
          { label: 'Tahrirlash' },
        ]}
        action={<BackButton onClick={() => navigate(discountsPath)} />}
      />

      <FormProvider {...formMethods}>
        <form className="space-y-5" onSubmit={onSubmit} autoComplete="off">
          <SectionContainer label="Asosiy ma'lumotlar">
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                name="name"
                className="md:col-span-2"
                label="Chegirma nomi (ixtiyoriy)"
                placeholder="Masalan: Ramazon chegirmasi"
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
                placeholder={
                  watch('discountType') === 'percent' ? 'Masalan: 20' : 'Masalan: 15000'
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

          <SectionContainer label="Mahsulot qo'shish">
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {tr('onlineDiscounts.productSearchLabel', 'Mahsulot qidiruvi')}
              </Typography>
              <button
                type="button"
                onClick={() => {
                  setModalSelectedIds(selectedVariantIds);
                  setIsProductSearchOpen(true);
                }}
                className="focus-accent h-10 w-full rounded-lg border px-3 text-left outline-none"
                style={filterControlStyle}
              >
                <Typography as="span" variant="caption" tone="muted">
                  {nameFilter.trim()
                    ? `${tr('common.search', 'Qidiruv')}: ${nameFilter.trim()}`
                    : tr(
                        'onlineDiscounts.selectProductPrompt',
                        "Mahsulot tanlash uchun bosing",
                      )}
                </Typography>
              </button>
            </div>
          </SectionContainer>

          <div className="space-y-3">
            <Typography variant="label" tone="title">
              {tr('onlineDiscounts.selectedProductsTitle', "Tanlangan mahsulotlar ro'yxati")}
            </Typography>
            <InfoListTable<DiscountProductPreviewRow>
              rows={selectedRows}
              columns={previewColumns}
              rowKey={(row) => row.id}
              isLoading={false}
              pageSize={50}
              emptyLabel="Hali mahsulot tanlanmagan"
            />
            {errors.bookVariantIds?.message ? (
              <Typography variant="caption" tone="warning">
                {String(errors.bookVariantIds.message)}
              </Typography>
            ) : null}
          </div>

          <InventoryProductSearchModal
            open={isProductSearchOpen}
            query={nameFilter}
            categoryValue={modalCategoryId}
            categoryOptions={categoryOptions}
            mode={searchMode}
            status={isPreviewLoading ? 'loading' : 'success'}
            items={productSearchItems}
            onQueryChange={setNameFilter}
            onCategoryValueChange={setModalCategoryId}
            onModeChange={setSearchMode}
            selectionMode="multiple"
            selectedIds={modalSelectedIds}
            onSelectedIdsChange={setModalSelectedIds}
            onClose={() => {
              setIsProductSearchOpen(false);
              setModalSelectedIds([]);
              setModalCategoryId('');
            }}
            onSelect={() => undefined}
            onConfirmSelection={() => {
              setSelectedPreviewRowKeys(modalSelectedIds);
              setIsProductSearchOpen(false);
              setModalSelectedIds([]);
              setModalCategoryId('');
            }}
            confirmLabel="Tasdiqlash"
          />

          <FormActions
            isSubmitting={isSubmitting}
            cancelLabel="Bekor qilish"
            submitLabel="Saqlash"
            submittingLabel="Saqlanmoqda..."
            onCancel={() => navigate(discountsPath)}
            onSubmit={() => void onSubmit()}
          />
        </form>
      </FormProvider>
    </section>
  );
}
