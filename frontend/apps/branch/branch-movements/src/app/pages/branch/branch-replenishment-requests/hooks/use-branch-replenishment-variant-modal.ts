import { useMemo, useState } from 'react';
import type {
  BookDetail,
  BookVariantDetail,
  BookVariantSearchItem,
  NamedItem,
  VariantMeta,
} from '../types';
import {
  gatewayApiBase,
  gatewayOrigin,
  readJson,
  resolveImageUrl,
  toArray,
  toNumber,
  toObject,
} from '../utils';

type Params = {
  appendDraftLine: (item: BookVariantSearchItem, qty: number) => void;
  draftQuantityByVariant: (variantId: number) => number;
  onAfterConfirm: () => void;
};

export function useBranchReplenishmentVariantModal({
  appendDraftLine,
  draftQuantityByVariant,
  onAfterConfirm,
}: Params) {
  const [isVariantModalOpen, setIsVariantModalOpen] = useState(false);
  const [variantModalLoading, setVariantModalLoading] = useState(false);
  const [variantModalQuantity, setVariantModalQuantity] = useState('');
  const [variantModalError, setVariantModalError] = useState('');
  const [selectedVariant, setSelectedVariant] = useState<BookVariantSearchItem | null>(null);
  const [selectedVariantImages, setSelectedVariantImages] = useState<string[]>([]);
  const [variantMeta, setVariantMeta] = useState<VariantMeta | null>(null);

  const emptyMeta = (item: BookVariantSearchItem): VariantMeta => ({
    productName: item.productName?.trim() || item.title || '-',
    authorName: '-',
    publisherName: '-',
    categoryName: '-',
    writtenLanguageName: '-',
    contentLanguageName: '-',
    code: item.code?.trim() || String(item.id),
    barcode: item.barcode?.trim() || '-',
    coverType: '-',
    pageCount: '-',
    description: '-',
    itemType: item.itemType,
  });

  const fetchNamedValue = async (path: string, id: number | null | undefined) => {
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) return '-';
    try {
      const response = await fetch(`${gatewayApiBase()}${path}/${numericId}`, { credentials: 'include' });
      if (!response.ok) return '-';
      const payload = await readJson(response);
      const item = toObject<NamedItem>(payload);
      return item?.name?.trim() || '-';
    } catch {
      return '-';
    }
  };

  const readImageList = (value: unknown): string[] => {
    if (!value) return [];
    if (Array.isArray(value)) {
      return value
        .filter((entry): entry is string => typeof entry === 'string')
        .map((entry) => entry.trim())
        .filter(Boolean);
    }
    if (typeof value === 'string') {
      const one = value.trim();
      return one ? [one] : [];
    }
    return [];
  };

  const buildImageCandidates = (value: string): string[] => {
    const base = gatewayApiBase();
    const origin = gatewayOrigin();
    if (!value) return [];
    if (/^https?:\/\//i.test(value)) return [value];
    const normalized = value.startsWith('/') ? value : `/${value}`;
    return [`${base}${normalized}`, `${origin}${normalized}`, resolveImageUrl(value), normalized];
  };

  const resolveVariantImages = async (
    searchItem: BookVariantSearchItem,
    detail: BookVariantDetail | null,
    book: BookDetail | null,
  ) => {
    const images = new Map<string, string>();

    const normalizeImage = (value: string): string => {
      const base = gatewayApiBase();
      const origin = gatewayOrigin();
      const raw = value.trim();
      if (!raw) return '';
      if (raw.startsWith(`${base}/`)) return raw.slice(base.length);
      if (raw === base) return '/';
      if (raw.startsWith(`${origin}/`)) return raw.slice(origin.length);
      if (/^https?:\/\//i.test(raw)) return raw;
      return raw.startsWith('/') ? raw : `/${raw}`;
    };

    const imageKey = (value: string): string => {
      const normalized = normalizeImage(value);
      return normalized.toLowerCase();
    };

    const addAll = (items: string[]) => {
      for (const entry of items) {
        const normalized = normalizeImage(entry);
        if (!normalized) continue;
        const key = imageKey(normalized);
        if (!images.has(key)) images.set(key, normalized);
      }
    };

    addAll(readImageList(detail?.imageUrls));
    addAll(readImageList(detail?.imageUrl));

    const searchObject = searchItem as unknown as {
      imageUrls?: unknown;
      imageUrl?: unknown;
      mainImageUrl?: unknown;
    };
    addAll(readImageList(searchObject.imageUrls));
    addAll(readImageList(searchObject.imageUrl));
    addAll(readImageList(searchObject.mainImageUrl));

    if (book) {
      const bookObject = book as unknown as {
        imageUrls?: unknown;
        imageUrl?: unknown;
        images?: unknown;
      };
      addAll(readImageList(bookObject.imageUrls));
      addAll(readImageList(bookObject.imageUrl));
      addAll(readImageList(bookObject.images));
    }

    if (images.size === 0 && searchItem.code?.trim()) {
      try {
        const params = new URLSearchParams({
          q: searchItem.code.trim(),
          limit: '10',
        });
        const response = await fetch(`${gatewayApiBase()}/book-variants/search?${params.toString()}`, {
          credentials: 'include',
        });
        if (response.ok) {
          const payload = await readJson(response);
          const matches = toArray<BookVariantSearchItem>(payload);
          const exact = matches.find((entry) => Number(entry.id) === Number(searchItem.id));
          const matched = exact ?? matches[0];
          if (matched) {
            const matchedObject = matched as unknown as {
              imageUrls?: unknown;
              imageUrl?: unknown;
              mainImageUrl?: unknown;
            };
            addAll(readImageList(matchedObject.imageUrls));
            addAll(readImageList(matchedObject.imageUrl));
            addAll(readImageList(matchedObject.mainImageUrl));
          }
        }
      } catch {
        // ignore image search fallback failures
      }
    }

    return Array.from(images.values());
  };

  const loadVariantMeta = async (
    searchItem: BookVariantSearchItem,
    detail: BookVariantDetail | null,
    book: BookDetail | null,
  ): Promise<VariantMeta> => {
    const fallbackName = searchItem.productName?.trim() || searchItem.title || '-';
    const detailBookId = Number(detail?.bookId);
    const searchBookId = Number(searchItem.bookId);
    const bookId =
      Number.isInteger(detailBookId) && detailBookId > 0
        ? detailBookId
        : Number.isInteger(searchBookId) && searchBookId > 0
          ? searchBookId
          : 0;
    const productName = book?.productName?.trim() || book?.title?.trim() || fallbackName;

    const detailObject = detail ?? null;
    const detailRaw = detail as unknown as Record<string, unknown> | null;
    const searchRaw = searchItem as unknown as Record<string, unknown>;
    const bookObject = book as
      | (BookDetail & {
          authorId?: number | null;
          publisherId?: number | null;
          categoryId?: number | null;
        })
      | null;

    const pickId = (...values: Array<unknown>) => {
      for (const value of values) {
        const num = Number(value);
        if (Number.isInteger(num) && num > 0) return num;
      }
      return null;
    };

    const writtenLanguageId = pickId(
      detailObject?.writtenLanguageId,
      detailRaw?.written_language_id,
      searchRaw.writtenLanguageId,
      searchRaw.written_language_id,
    );
    const contentLanguageId = pickId(
      detailObject?.contentLanguageId,
      detailRaw?.content_language_id,
      searchRaw.contentLanguageId,
      searchRaw.content_language_id,
    );

    const searchCategoryName = String(
      searchRaw.categoryName ?? searchRaw.category_name ?? '',
    ).trim();
    const searchAuthorName = String(
      searchRaw.authorName ?? searchRaw.author_name ?? '',
    ).trim();
    const searchPublisherName = String(
      searchRaw.publisherName ?? searchRaw.publisher_name ?? '',
    ).trim();
    const authorName = searchAuthorName || '-';
    const publisherName = searchPublisherName || '-';
    const categoryName = searchCategoryName || '-';

    const searchWrittenName = String(searchRaw.writtenLanguageName ?? searchRaw.written_language_name ?? '').trim();
    const searchContentName = String(searchRaw.contentLanguageName ?? searchRaw.content_language_name ?? '').trim();

    const [writtenLanguageById, contentLanguageById] = await Promise.all([
      fetchNamedValue('/languages', writtenLanguageId),
      fetchNamedValue('/languages', contentLanguageId),
    ]);
    const writtenLanguageName = writtenLanguageById !== '-' ? writtenLanguageById : searchWrittenName || '-';
    const contentLanguageName = contentLanguageById !== '-' ? contentLanguageById : searchContentName || '-';

    const pageCount =
      Number.isFinite(Number(detailObject?.pageCount)) && Number(detailObject?.pageCount) > 0
        ? String(Math.trunc(Number(detailObject?.pageCount)))
        : '-';

    const meta: VariantMeta = {
      productName,
      authorName,
      publisherName,
      categoryName,
      writtenLanguageName,
      contentLanguageName,
      code: detailObject?.code?.trim() || searchItem.code?.trim() || String(searchItem.id),
      barcode: detailObject?.barcode?.trim() || searchItem.barcode?.trim() || '-',
      coverType: detailObject?.coverType?.trim() || '-',
      pageCount,
      description: book?.description?.trim() || '-',
      itemType: (detailObject?.itemType ?? book?.itemType ?? searchItem.itemType ?? 'book') as
        | 'book'
        | 'product',
    };

    if (bookId > 0 || meta.productName) return meta;
    return emptyMeta(searchItem);
  };

  const closeVariantModal = () => {
    setIsVariantModalOpen(false);
    setSelectedVariant(null);
    setSelectedVariantImages([]);
    setVariantMeta(null);
    setVariantModalQuantity('');
    setVariantModalError('');
    setVariantModalLoading(false);
  };

  const openVariantModal = async (item: BookVariantSearchItem) => {
    setSelectedVariant(item);
    setVariantModalQuantity('');
    setVariantModalError('');
    setSelectedVariantImages([]);
    setVariantMeta(emptyMeta(item));
    setIsVariantModalOpen(true);
    setVariantModalLoading(true);
    try {
      let detail: BookVariantDetail | null = null;
      const response = await fetch(`${gatewayApiBase()}/book-variants/${item.id}`, { credentials: 'include' });
      if (response.ok) {
        const payload = await readJson(response);
        detail = toObject<BookVariantDetail>(payload);
      }

      let book: BookDetail | null = null;
      const detailBookId = Number(detail?.bookId);
      const searchBookId = Number(item.bookId);
      const bookId =
        Number.isInteger(detailBookId) && detailBookId > 0
          ? detailBookId
          : Number.isInteger(searchBookId) && searchBookId > 0
            ? searchBookId
            : 0;

      if (bookId > 0) {
        try {
          const bookResponse = await fetch(`${gatewayApiBase()}/books/${bookId}`, {
            credentials: 'include',
          });
          if (bookResponse.ok) {
            const payload = await readJson(bookResponse);
            book = toObject<BookDetail>(payload);
          }
        } catch {
          book = null;
        }
      }

      const [images, meta] = await Promise.all([
        resolveVariantImages(item, detail, book),
        loadVariantMeta(item, detail, book),
      ]);
      setSelectedVariantImages(images);
      setVariantMeta(meta);
    } catch {
      setSelectedVariantImages([]);
      setVariantMeta(emptyMeta(item));
    } finally {
      setVariantModalLoading(false);
    }
  };

  const confirmVariantSelection = () => {
    if (!selectedVariant) return;
    const qty = Number(variantModalQuantity);
    if (!Number.isInteger(qty) || qty <= 0) {
      setVariantModalError("Miqdor musbat butun son bo'lishi kerak");
      return;
    }
    const stock = Math.max(0, Math.trunc(toNumber(selectedVariant.currentStock)));
    const existing = draftQuantityByVariant(selectedVariant.id);
    if (stock <= 0) {
      setVariantModalError('Asosiy omborda qoldiq yo‘q');
      return;
    }
    if (existing + qty > stock) {
      setVariantModalError(`Asosiy omborda maksimal ${stock} ta mavjud`);
      return;
    }
    appendDraftLine(selectedVariant, qty);
    onAfterConfirm();
    closeVariantModal();
  };

  const stepModalQuantity = (delta: number) => {
    const parsed = Number(variantModalQuantity);
    const current = Number.isFinite(parsed) ? Math.max(0, Math.trunc(parsed)) : 0;
    const next = Math.max(0, current + delta);
    setVariantModalQuantity(next > 0 ? String(next) : '');
    setVariantModalError('');
  };

  const selectedVariantStock = toNumber(selectedVariant?.currentStock);
  const isSelectedVariantOutOfStock = Boolean(selectedVariant) && selectedVariantStock <= 0;
  const selectedVariantUnitPrice = toNumber(selectedVariant?.wholesalePrice);
  const selectedVariantQuantity = toNumber(variantModalQuantity);
  const selectedVariantLineTotal = useMemo(
    () =>
      selectedVariantUnitPrice > 0 && selectedVariantQuantity > 0
        ? selectedVariantUnitPrice * selectedVariantQuantity
        : 0,
    [selectedVariantQuantity, selectedVariantUnitPrice],
  );

  return {
    closeVariantModal,
    confirmVariantSelection,
    isSelectedVariantOutOfStock,
    isVariantModalOpen,
    openVariantModal,
    selectedVariant,
    selectedVariantImages,
    selectedVariantLineTotal,
    selectedVariantStock,
    setVariantModalQuantity,
    stepModalQuantity,
    variantMeta,
    variantModalError,
    variantModalLoading,
    variantModalQuantity,
  };
}
