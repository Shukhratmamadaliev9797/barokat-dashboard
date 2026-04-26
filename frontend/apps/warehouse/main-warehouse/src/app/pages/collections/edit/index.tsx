import {
  BackButton,
  DateInput,
  FilterContainer,
  FilterField,
  FilterGrid,
  FilterResetButton,
  FormActions,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  Input,
  InventoryProductSearchModal,
  PageHeader,
  SectionContainer,
  Typography,
  filterControlStyle,
  useToast,
} from '@frontend-nx2/ui';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { normalizeApiBaseUrl } from '../../books/create/services/inventory-add-book.api';
import type { InfoListTableColumn } from '@frontend-nx2/ui';
import { CollectionImageUploadField } from '../components/collection-image-upload-field';

type CollectionEditFormValues = {
  name: string;
  startsAt: string;
  endsAt: string;
};

type CollectionFilterPreviewRow = {
  id: number;
  name: string;
  category: string;
  itemType: string;
  itemTypeKey: 'book' | 'product';
  mainCategoryId?: number | null;
  subCategoryId?: number | null;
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
};

type CollectionDetailsResponse = {
  id: number;
  name: string;
  imageUrl?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  items: Array<{ id: number; bookVariantId: number }>;
};

const BOOK_VARIANTS_PAGE_SIZE = 50;

function toDateInputValue(value?: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function CollectionsEditPage() {
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const toast = useToast();
  const collectionId = Number(params.id);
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
  const [previewRows, setPreviewRows] = useState<CollectionFilterPreviewRow[]>([]);
  const [collectionImageFile, setCollectionImageFile] = useState<File | null>(null);
  const [collectionImagePreviewUrl, setCollectionImagePreviewUrl] = useState('');
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadError, setLoadError] = useState<null | { type: 'network' | 'generic'; message: string }>(null);

  const formMethods = useForm<CollectionEditFormValues>({
    defaultValues: {
      name: '',
      startsAt: '',
      endsAt: '',
    },
  });

  const {
    setError,
    clearErrors,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = formMethods;

  const previewColumns: InfoListTableColumn<CollectionFilterPreviewRow>[] = [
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

  const onSelectCollectionImage = (file: File | null) => {
    if (collectionImagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(collectionImagePreviewUrl);
    }
    if (!file) {
      setCollectionImageFile(null);
      return;
    }
    setCollectionImageFile(file);
    setCollectionImagePreviewUrl(URL.createObjectURL(file));
  };

  const onRemoveCollectionImage = () => {
    if (collectionImagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(collectionImagePreviewUrl);
    }
    setCollectionImageFile(null);
    setCollectionImagePreviewUrl('');
  };

  useEffect(() => {
    return () => {
      if (collectionImagePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(collectionImagePreviewUrl);
      }
    };
  }, [collectionImagePreviewUrl]);

  const productSearchItems = useMemo(
    () => {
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
        itemType: row.itemType === 'Tovar' ? 'product' : 'book',
      }));
    },
    [modalCategoryId, previewRows],
  );

  useEffect(() => {
    const controller = new AbortController();
    const loadCollection = async () => {
      if (!Number.isInteger(collectionId) || collectionId <= 0) {
        setLoadError({ type: 'generic', message: "Kolleksiya ID noto'g'ri" });
        setIsInitialLoading(false);
        return;
      }
      setIsInitialLoading(true);
      setLoadError(null);
      try {
        const response = await fetch(
          `${normalizeApiBaseUrl()}/book-collections/${collectionId}`,
          {
            credentials: 'include',
            signal: controller.signal,
          },
        );
        if (!response.ok) {
          throw new Error("Kolleksiya ma'lumotini yuklashda xatolik yuz berdi");
        }
        const payload = (await response.json()) as CollectionDetailsResponse;
        setValue('name', String(payload.name ?? ''), {
          shouldDirty: false,
          shouldTouch: false,
        });
        setValue('startsAt', toDateInputValue(payload.startsAt), {
          shouldDirty: false,
          shouldTouch: false,
        });
        setValue('endsAt', toDateInputValue(payload.endsAt), {
          shouldDirty: false,
          shouldTouch: false,
        });
        setCollectionImagePreviewUrl(String(payload.imageUrl ?? '').trim());
        const selectedIds = (Array.isArray(payload.items) ? payload.items : [])
          .map((item) => Number(item.bookVariantId))
          .filter((value) => Number.isInteger(value) && value > 0);
        setSelectedPreviewRowKeys(selectedIds);
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        const message =
          error instanceof Error
            ? error.message
            : "Kolleksiya ma'lumotini yuklashda xatolik yuz berdi";
        const networkLike =
          error instanceof TypeError ||
          (error instanceof Error &&
            /Failed to fetch|NetworkError|Load failed/i.test(error.message));
        setLoadError({ type: networkLike ? 'network' : 'generic', message });
      } finally {
        setIsInitialLoading(false);
      }
    };
    void loadCollection();
    return () => controller.abort();
  }, [collectionId, setValue]);

  useEffect(() => {
    const controller = new AbortController();
    const loadCategories = async () => {
      try {
        const response = await fetch(`${normalizeApiBaseUrl()}/categories`, {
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
            `${normalizeApiBaseUrl()}/book-variants/search?${params.toString()}`,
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

          if (currentPageRows.length < BOOK_VARIANTS_PAGE_SIZE) {
            break;
          }

          offset += BOOK_VARIANTS_PAGE_SIZE;
        }

        const mappedRows = allRows
          .map<CollectionFilterPreviewRow>((item) => {
            const primaryName =
              (item.productName ?? '').trim() || (item.title ?? '').trim() || `#${item.id}`;
            const categoryName = item.subCategoryName || item.categoryName || '-';
            return {
              id: item.id,
              name: primaryName,
              category: categoryName,
              itemType: item.itemType === 'product' ? 'Tovar' : 'Kitob',
              itemTypeKey: item.itemType,
              mainCategoryId: item.categoryId ?? null,
              subCategoryId: item.subCategoryId ?? null,
            };
          });

        setPreviewRows(mappedRows);
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === 'AbortError'
        ) {
          return;
        }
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

    return () => {
      controller.abort();
    };
  }, [nameFilter, toast]);

  const onSubmit = handleSubmit(async (values) => {
    clearErrors();

    const name = values.name.trim();
    if (!name) {
      setError('name', { type: 'required', message: "Kolleksiya nomi majburiy" });
      return;
    }

    const startsAt = values.startsAt?.trim() ? new Date(values.startsAt) : undefined;
    const endsAt = values.endsAt?.trim() ? new Date(values.endsAt) : undefined;
    if (startsAt && endsAt && startsAt.getTime() > endsAt.getTime()) {
      setError('startsAt', {
        type: 'validate',
        message: 'Boshlanish sana tugash sanadan katta bo`lishi mumkin emas',
      });
      setError('endsAt', {
        type: 'validate',
        message: 'Tugash sana boshlanish sanadan kichik bo`lishi mumkin emas',
      });
      return;
    }

    const payload: Record<string, unknown> = {
      name,
    };
    if (startsAt) payload.startsAt = startsAt.toISOString();
    if (endsAt) payload.endsAt = endsAt.toISOString();
    if (selectedVariantIds.length > 0) {
      payload.bookVariantIds = selectedVariantIds;
      const selectedItemTypeKeys = new Set(
        selectedRows.map((row) => row.itemTypeKey),
      );
      if (selectedItemTypeKeys.size === 1) {
        payload.itemType = Array.from(selectedItemTypeKeys)[0];
      }
    }

    try {
      if (collectionImageFile) {
        const formData = new FormData();
        formData.set('collectionName', name);
        formData.set('image', collectionImageFile);

        const uploadResponse = await fetch(
          `${normalizeApiBaseUrl()}/book-collections/upload-image`,
          {
            method: 'POST',
            credentials: 'include',
            body: formData,
          },
        );

        if (!uploadResponse.ok) {
          const uploadErrorBody = (await uploadResponse
            .json()
            .catch(() => null)) as { message?: string | string[] } | null;
          const uploadMessage = Array.isArray(uploadErrorBody?.message)
            ? uploadErrorBody.message[0]
            : uploadErrorBody?.message;
          throw new Error(uploadMessage || 'Rasm yuklashda xatolik yuz berdi');
        }

        const uploadPayload = (await uploadResponse
          .json()
          .catch(() => null)) as { imageUrl?: string } | null;
        const uploadedImageUrl = String(uploadPayload?.imageUrl ?? '').trim();
        if (uploadedImageUrl) {
          payload.imageUrl = uploadedImageUrl;
        }
      } else if (!collectionImagePreviewUrl) {
        payload.imageUrl = '';
      }

      const response = await fetch(`${normalizeApiBaseUrl()}/book-collections/${collectionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as
          | { message?: string | string[] }
          | null;
        const message = Array.isArray(errorBody?.message)
          ? errorBody?.message?.[0]
          : errorBody?.message;
        throw new Error(message || 'Kolleksiyani yangilashda xatolik yuz berdi');
      }

      toast.success("Kolleksiya muvaffaqiyatli yangilandi");
      navigate('/main-warehouse/collections');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Kolleksiyani yangilashda xatolik yuz berdi',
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
        title="Kolleksiyani tahrirlash"
        description="Kolleksiya ma'lumotlarini yangilang."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Kolleksiyalar', onClick: () => navigate('/main-warehouse/collections') },
          { label: 'Tahrirlash' },
        ]}
        action={
          <BackButton onClick={() => navigate('/main-warehouse/collections')} />
        }
      />

      <FormProvider {...formMethods}>
        <form className="space-y-5" onSubmit={onSubmit} autoComplete="off">
          <SectionContainer label="Asosiy ma'lumotlar">
            <div className="space-y-4">
              <Input
                name="name"
                label="Kolleksiya nomi"
                required
                placeholder="Masalan: Hafta tovarlari"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <DateInput
                    label="Boshlanish sanasi (ixtiyoriy)"
                    value={watch('startsAt') ?? ''}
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

                <div className="space-y-1">
                  <DateInput
                    label="Tugash sanasi (ixtiyoriy)"
                    value={watch('endsAt') ?? ''}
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
            </div>
          </SectionContainer>

          <CollectionImageUploadField
            imagePreviewUrl={collectionImagePreviewUrl}
            onSelectImage={onSelectCollectionImage}
            onRemoveImage={onRemoveCollectionImage}
          />

          <FilterContainer>
            <FilterGrid className="md:grid-cols-[1fr_auto]">
              <FilterField label="Mahsulot qo'shish">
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
                      ? `Qidiruv: ${nameFilter.trim()}`
                      : "Mahsulot tanlash uchun bosing"}
                  </Typography>
                </button>
              </FilterField>
              <div className="flex items-end">
                <FilterResetButton
                  onClick={() => {
                    setNameFilter('');
                  }}
                  ariaLabel="collections-edit-filters-reset"
                />
              </div>
            </FilterGrid>
          </FilterContainer>

          <InfoListTable<CollectionFilterPreviewRow>
            rows={selectedRows}
            columns={previewColumns}
            rowKey={(row) => row.id}
            isLoading={false}
            pageSize={50}
            emptyLabel="Hali mahsulot tanlanmagan"
          />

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
            onSelect={() => {
              // multi-select mode: row click does not auto-add
            }}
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
            onCancel={() => navigate('/main-warehouse/collections')}
            onSubmit={() => void onSubmit()}
          />
        </form>
      </FormProvider>
    </section>
  );
}
