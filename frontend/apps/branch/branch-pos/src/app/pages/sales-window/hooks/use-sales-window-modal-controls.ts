import { useCallback } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { requestSaleDocumentDetailsWithFallback } from '../services';
import { mapArchivedSaleLines } from '../utils';
import type {
  ArchivedSaleDetailsState,
  BannerState,
  DiscountMode,
  PosCatalogItem,
  SaleDocumentArchiveDetailsResponse,
  SaleDocumentListItemResponse,
} from '../types';

type Params = {
  appliedDiscount: { mode: DiscountMode; value: number } | null;
  discountModeDraft: DiscountMode;
  discountValueDraft: string;
  draftParsedValue: number;
  returnSourceSale: unknown;
  setBanner: (value: BannerState | null) => void;
  setDiscountModeDraft: (value: DiscountMode) => void;
  setDiscountValueDraft: (value: string) => void;
  setAppliedDiscount: (value: { mode: DiscountMode; value: number } | null) => void;
  setIsDiscountModalOpen: (value: boolean) => void;
  setSelectedProduct: (value: PosCatalogItem | null) => void;
  setProductPriceMode: (value: 'wholesale' | 'sale' | 'retail') => void;
  setProductPriceDraft: (value: string) => void;
  setProductQuantityDraft: (value: string) => void;
  setProductModalError: (value: string) => void;
  setIsSearchModalOpen: (value: boolean) => void;
  setIsProductModalOpen: (value: boolean) => void;
  setArchivedSaleDetails: (value: Record<number, ArchivedSaleDetailsState>) => void;
  setIsArchiveListModalOpen: (value: boolean) => void;
  setIsRecentSalesModalOpen: (value: boolean) => void;
  setSelectedRecentSale: (value: SaleDocumentListItemResponse | null) => void;
  setSelectedRecentSaleDetails: (value: ArchivedSaleDetailsState) => void;
  setIsRecentSaleDetailsModalOpen: (value: boolean) => void;
};

export function useSalesWindowModalControls(params: Params) {
  const {
    appliedDiscount,
    discountModeDraft,
    discountValueDraft,
    draftParsedValue,
    returnSourceSale,
    setBanner,
    setDiscountModeDraft,
    setDiscountValueDraft,
    setAppliedDiscount,
    setIsDiscountModalOpen,
    setSelectedProduct,
    setProductPriceMode,
    setProductPriceDraft,
    setProductQuantityDraft,
    setProductModalError,
    setIsSearchModalOpen,
    setIsProductModalOpen,
    setArchivedSaleDetails,
    setIsArchiveListModalOpen,
    setIsRecentSalesModalOpen,
    setSelectedRecentSale,
    setSelectedRecentSaleDetails,
    setIsRecentSaleDetailsModalOpen,
  } = params;

  const openDiscountModal = useCallback(() => {
    if (appliedDiscount) {
      setDiscountModeDraft(appliedDiscount.mode);
      setDiscountValueDraft(String(appliedDiscount.value));
    } else {
      setDiscountModeDraft('percent');
      setDiscountValueDraft('');
    }
    setIsDiscountModalOpen(true);
  }, [appliedDiscount, setDiscountModeDraft, setDiscountValueDraft, setIsDiscountModalOpen]);

  const closeDiscountModal = useCallback(() => setIsDiscountModalOpen(false), [setIsDiscountModalOpen]);

  const saveDiscount = useCallback(() => {
    if (!discountValueDraft.trim()) {
      setAppliedDiscount(null);
      setIsDiscountModalOpen(false);
      return;
    }
    setAppliedDiscount({
      mode: discountModeDraft,
      value: discountModeDraft === 'percent' ? Math.max(0, Math.min(100, draftParsedValue)) : Math.max(0, draftParsedValue),
    });
    setIsDiscountModalOpen(false);
  }, [discountModeDraft, discountValueDraft, draftParsedValue, setAppliedDiscount, setIsDiscountModalOpen]);

  const openProductPickerModal = useCallback(
    (product: PosCatalogItem) => {
      const defaultPrice = product.retailPrice || product.salePrice || product.wholesalePrice || product.price;
      setSelectedProduct(product);
      setProductPriceMode('retail');
      setProductPriceDraft(String(defaultPrice > 0 ? defaultPrice : 0));
      setProductQuantityDraft('1');
      setProductModalError('');
      setIsSearchModalOpen(false);
      setIsProductModalOpen(true);
    },
    [setIsProductModalOpen, setIsSearchModalOpen, setProductModalError, setProductPriceDraft, setProductPriceMode, setProductQuantityDraft, setSelectedProduct],
  );

  const closeProductPickerModal = useCallback(() => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
    setProductModalError('');
  }, [setIsProductModalOpen, setProductModalError, setSelectedProduct]);

  const openSearchModal = useCallback(() => {
    if (returnSourceSale) return setBanner({ tone: 'info', text: "Qaytarish rejimida mahsulot qo'shib bo'lmaydi." });
    setIsSearchModalOpen(true);
  }, [returnSourceSale, setBanner, setIsSearchModalOpen]);

  const openRecentSaleDetailsModal = useCallback(
    async (sale: SaleDocumentListItemResponse) => {
      setIsRecentSalesModalOpen(false);
      setSelectedRecentSale(sale);
      setSelectedRecentSaleDetails({ isLoading: true, error: null, lines: mapArchivedSaleLines(sale.lines) });
      setIsRecentSaleDetailsModalOpen(true);
      try {
        const detail = await requestSaleDocumentDetailsWithFallback<SaleDocumentArchiveDetailsResponse>(sale.id);
        setSelectedRecentSaleDetails({ isLoading: false, error: null, lines: mapArchivedSaleLines(detail.lines) });
      } catch (error) {
        setSelectedRecentSaleDetails({
          isLoading: false,
          error: toUserSafeError((error as Error)?.message ?? error, "Savdo tafsilotini olib bo'lmadi."),
          lines: [],
        });
      }
    },
    [setIsRecentSaleDetailsModalOpen, setIsRecentSalesModalOpen, setSelectedRecentSale, setSelectedRecentSaleDetails],
  );

  return {
    openDiscountModal,
    closeDiscountModal,
    saveDiscount,
    openProductPickerModal,
    closeProductPickerModal,
    openSearchModal,
    closeSearchModal: () => setIsSearchModalOpen(false),
    openArchiveListModal: () => {
      setArchivedSaleDetails({});
      setIsArchiveListModalOpen(true);
    },
    closeArchiveListModal: () => setIsArchiveListModalOpen(false),
    openRecentSalesModal: () => setIsRecentSalesModalOpen(true),
    closeRecentSalesModal: () => setIsRecentSalesModalOpen(false),
    openRecentSaleDetailsModal,
    closeRecentSaleDetailsModal: () => {
      setIsRecentSaleDetailsModalOpen(false);
      setSelectedRecentSale(null);
      setSelectedRecentSaleDetails({ isLoading: false, error: null, lines: [] });
    },
  };
}

