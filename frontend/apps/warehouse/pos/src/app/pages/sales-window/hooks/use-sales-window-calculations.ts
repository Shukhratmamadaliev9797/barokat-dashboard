import { useCallback, useMemo } from 'react';
import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import type {
  EditableField,
  PosCatalogItem,
  PosRowItem,
  PriceMode,
  SearchMode,
  SearchStatus,
} from '../types';
import type {
  InventoryProductSearchItem,
  InventoryProductSearchStatus,
} from '@frontend-nx2/ui';
import { useSalesWindowRowAndNumpadHandlers } from './use-sales-window-row-and-numpad-handlers';
import { useSalesWindowSearchEffects } from './use-sales-window-search-effects';

type Params = {
  now: Date;
  theme: 'light' | 'dark';
  setTheme: (value: 'light' | 'dark') => void;
  currencyMode: 'USD' | 'UZS';
  rows: PosRowItem[];
  appliedDiscount: { mode: 'percent' | 'amount'; value: number } | null;
  selectedProduct: PosCatalogItem | null;
  productPriceDraft: string;
  productQuantityDraft: string;
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setSearch: Dispatch<SetStateAction<string>>;
  setRecommendations: Dispatch<SetStateAction<PosCatalogItem[]>>;
  setProductModalError: Dispatch<SetStateAction<string>>;
  setIsProductModalOpen: (value: boolean) => void;
  setSelectedProduct: (value: PosCatalogItem | null) => void;
  lastFocusedEditableFieldRef: MutableRefObject<EditableField | null>;
  returnSourceSale: unknown;
  discountModeDraft: 'percent' | 'amount';
  discountValueDraft: string;
  search: string;
  searchMode: SearchMode;
  recommendations: PosCatalogItem[];
  searchStatus: SearchStatus;
  searchHasMore: boolean;
  latestSearchRequestRef: MutableRefObject<number>;
  partyPaymentAmountInput: string;
  setPartyPaymentAmountInput: (value: string) => void;
  isSearchModalOpen: boolean;
  setSearchStatus: (value: SearchStatus) => void;
  setSearchHasMore: (value: boolean) => void;
};

export function useSalesWindowCalculations(params: Params) {
  const {
    now,
    theme,
    setTheme,
    currencyMode,
    rows,
    appliedDiscount,
    selectedProduct,
    productPriceDraft,
    productQuantityDraft,
    setRows,
    setSearch,
    setRecommendations,
    setProductModalError,
    setIsProductModalOpen,
    setSelectedProduct,
    lastFocusedEditableFieldRef,
    returnSourceSale,
    discountModeDraft,
    discountValueDraft,
    search,
    searchMode,
    recommendations,
    searchStatus,
    searchHasMore,
    latestSearchRequestRef,
    partyPaymentAmountInput,
    setPartyPaymentAmountInput,
    isSearchModalOpen,
    setSearchStatus,
    setSearchHasMore,
  } = params;

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    window.localStorage.setItem('tabarok-theme', nextTheme);
  }, [setTheme, theme]);
  const liveTime = now.toLocaleTimeString('uz-UZ', { hour12: false });
  const formatMoney = useCallback(
    (value: number, currency: 'UZS' | 'USD' = currencyMode) =>
      new Intl.NumberFormat('uz-UZ', {
        minimumFractionDigits: currency === 'USD' ? 2 : 0,
        maximumFractionDigits: currency === 'USD' ? 2 : 0,
      }).format(Number.isFinite(value) ? value : 0),
    [currencyMode],
  );
  const formatCurrency = useCallback(
    (value: number, currency: 'UZS' | 'USD' = currencyMode) =>
      currency === 'USD'
        ? `${formatMoney(value, 'USD')} USD`
        : `${formatMoney(value, 'UZS')} so'm`,
    [currencyMode, formatMoney],
  );
  const subtotal = rows.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = rows.length;
  const totalQuantity = rows.reduce((sum, item) => sum + item.quantity, 0);
  const resolvedAppliedDiscount =
    appliedDiscount === null
      ? { amount: 0, percent: 0 }
      : appliedDiscount.mode === 'percent'
        ? { percent: Math.max(0, Math.min(100, appliedDiscount.value)), amount: subtotal * (Math.max(0, Math.min(100, appliedDiscount.value)) / 100) }
        : { amount: Math.max(0, Math.min(subtotal, appliedDiscount.value)), percent: subtotal > 0 ? (Math.max(0, Math.min(subtotal, appliedDiscount.value)) / subtotal) * 100 : 0 };
  const totalAfterDiscount = Math.max(0, subtotal - resolvedAppliedDiscount.amount);
  const selectedProductAvailableStock = selectedProduct
    ? Math.max(0, selectedProduct.totalStock - (rows.find((r) => r.variantId === selectedProduct.variantId)?.quantity ?? 0))
    : 0;

  const rowHandlers = useSalesWindowRowAndNumpadHandlers({
    returnSourceSale,
    selectedProduct,
    selectedProductAvailableStock,
    productPriceDraft,
    productQuantityDraft,
    setRows,
    setSearch,
    setRecommendations,
    setProductModalError,
    closeProductPickerModal: () => {
      setIsProductModalOpen(false);
      setSelectedProduct(null);
      setProductModalError('');
    },
    lastFocusedEditableFieldRef,
  });
  const productModalLineTotal =
    Math.max(0, rowHandlers.parsedProductPriceDraft) * rowHandlers.sanitizedProductQuantityDraft;
  const draftRawValue = Number(discountValueDraft.replace(',', '.'));
  const draftParsedValue = discountValueDraft.trim() === '' || Number.isNaN(draftRawValue) ? 0 : Math.max(0, draftRawValue);
  const draftResolved =
    discountModeDraft === 'percent'
      ? { percent: Math.max(0, Math.min(100, draftParsedValue)), amount: subtotal * (Math.max(0, Math.min(100, draftParsedValue)) / 100) }
      : { amount: Math.max(0, Math.min(subtotal, draftParsedValue)), percent: subtotal > 0 ? (Math.max(0, Math.min(subtotal, draftParsedValue)) / subtotal) * 100 : 0 };

  useSalesWindowSearchEffects({
    currencyMode,
    partyPaymentAmountInput,
    setPartyPaymentAmountInput,
    isSearchModalOpen,
    normalizedSearch: search.trim(),
    searchMode,
    latestSearchRequestRef,
    setSearchStatus,
    setRecommendations,
    setSearchHasMore,
  });
  const searchModalItems = useMemo(
    () =>
      recommendations.map(
        (item): (InventoryProductSearchItem & { catalogItem: PosCatalogItem }) => ({
          id: item.variantId,
          title: item.productName,
          subtitle: `${item.serial} · Qoldiq: ${item.totalStock}`,
          barcode: item.serial,
          code: item.code,
          stock: item.totalStock,
          currentStock: item.totalStock,
          wholesalePrice: item.wholesalePrice,
          salePrice: item.salePrice,
          retailPrice: item.retailPrice,
          price: item.price,
          catalogItem: item,
        }),
      ),
    [recommendations],
  );
  const uiSearchStatus: InventoryProductSearchStatus =
    searchStatus === 'error' ? 'error' : searchStatus === 'loading' ? 'loading' : recommendations.length > 0 ? 'success' : 'idle';

  return {
    toggleTheme,
    liveTime,
    formatMoney,
    formatCurrency,
    subtotal,
    totalItems,
    totalQuantity,
    resolvedAppliedDiscount,
    totalAfterDiscount,
    selectedProductAvailableStock,
    ...rowHandlers,
    productModalLineTotal,
    draftParsedValue,
    draftResolved,
    loadMoreSearchResults: () => {},
    searchModalItems,
    uiSearchStatus,
    searchHasMore,
  };
}
