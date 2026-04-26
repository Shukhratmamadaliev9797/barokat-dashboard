import { useMemo, useState } from 'react';
import type {
  BookDetail,
  BookVariantDetail,
  BookVariantSearchItem,
  NamedItem,
  VariantMeta,
} from '../types/branch-replenishment-requests.types';
import { gatewayApiBase, readJson, resolveImageUrl, toNumber, toObject } from '../utils';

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

  const fetchNamedValue = async (path: string, id: number | null | undefined) => {
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) return '-';
    try {
      const response = await fetch(`${gatewayApiBase()}${path}/${numericId}`, {
        credentials: 'include',
      });
      if (!response.ok) return '-';
      const payload = await readJson(response);
      const item = toObject<NamedItem>(payload);
      return item?.name?.trim() || '-';
    } catch {
      return '-';
    }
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

  const loadVariantMeta = async (searchItem: BookVariantSearchItem, detail: BookVariantDetail | null) => {
    const fallbackName = searchItem.productName?.trim() || searchItem.title || '-';
    const detailBookId = Number(detail?.bookId);
    const searchBookId = Number(searchItem.bookId);
    const bookId = Number.isInteger(detailBookId) && detailBookId > 0
      ? detailBookId
      : Number.isInteger(searchBookId) && searchBookId > 0
        ? searchBookId
        : 0;
    let productName = fallbackName;
    if (bookId > 0) {
      try {
        const response = await fetch(`${gatewayApiBase()}/books/${bookId}`, { credentials: 'include' });
        if (response.ok) {
          const payload = await readJson(response);
          const book = toObject<BookDetail>(payload);
          productName = book?.productName?.trim() || book?.title?.trim() || fallbackName;
        }
      } catch {
        productName = fallbackName;
      }
    }
    const [authorName, publisherName, categoryName] = await Promise.all([
      fetchNamedValue('/authors', detail?.authorId),
      fetchNamedValue('/publishers', detail?.publisherId),
      fetchNamedValue('/categories', detail?.categoryId),
    ]);
    setVariantMeta({ productName, authorName, publisherName, categoryName });
  };

  const openVariantModal = async (item: BookVariantSearchItem) => {
    setSelectedVariant(item);
    setVariantModalQuantity('');
    setVariantModalError('');
    setSelectedVariantImages([]);
    setVariantMeta({
      productName: item.productName?.trim() || item.title || '-',
      authorName: '-',
      publisherName: '-',
      categoryName: '-',
    });
    setIsVariantModalOpen(true);
    setVariantModalLoading(true);
    try {
      const response = await fetch(`${gatewayApiBase()}/book-variants/${item.id}`, {
        credentials: 'include',
      });
      if (!response.ok) {
        await loadVariantMeta(item, null);
        setVariantModalLoading(false);
        return;
      }
      const payload = await readJson(response);
      const detail = toObject<BookVariantDetail>(payload);
      const images = Array.isArray(detail?.imageUrls) ? detail.imageUrls.filter(Boolean) : [];
      setSelectedVariantImages(images.map((image) => resolveImageUrl(String(image))));
      await loadVariantMeta(item, detail);
    } catch {
      setSelectedVariantImages([]);
      await loadVariantMeta(item, null);
    } finally {
      setVariantModalLoading(false);
    }
  };

  const stepModalQuantity = (delta: number) => {
    const parsed = Number(variantModalQuantity);
    const current = Number.isFinite(parsed) ? Math.max(0, Math.trunc(parsed)) : 0;
    const next = Math.max(0, current + delta);
    setVariantModalQuantity(next > 0 ? String(next) : '');
    setVariantModalError('');
  };

  const selectedVariantStock = toNumber(selectedVariant?.currentStock);
  const selectedVariantUnitPrice = toNumber(selectedVariant?.wholesalePrice);
  const selectedVariantQuantity = toNumber(variantModalQuantity);
  const isSelectedVariantOutOfStock =
    Boolean(selectedVariant) && selectedVariantStock <= 0;

  const selectedVariantLineTotal = useMemo(
    () =>
      selectedVariantUnitPrice > 0 && selectedVariantQuantity > 0
        ? selectedVariantUnitPrice * selectedVariantQuantity
        : 0,
    [selectedVariantQuantity, selectedVariantUnitPrice],
  );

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
