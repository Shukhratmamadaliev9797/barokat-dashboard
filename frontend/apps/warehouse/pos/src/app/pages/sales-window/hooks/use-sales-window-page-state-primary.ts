import { useRef, useState } from 'react';
import type {
  BannerState,
  DiscountMode,
  EditableField,
  PosCatalogItem,
  PosRowItem,
  PriceMode,
  ReturnSourceSale,
  SalesWindowContextResponse,
  SearchMode,
  SearchStatus,
} from '../types';

export function useSalesWindowPageStatePrimary() {
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedEditableFieldRef = useRef<EditableField | null>(null);
  const latestSearchRequestRef = useRef(0);
  const latestPartyRequestRef = useRef(0);
  const processedReturnSaleQueryRef = useRef<number | null>(null);

  const [now, setNow] = useState(() => new Date());
  const [search, setSearch] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMode>('name');
  const [noteText, setNoteText] = useState('');
  const [rows, setRows] = useState<PosRowItem[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [recommendations, setRecommendations] = useState<PosCatalogItem[]>([]);
  const [searchStatus, setSearchStatus] = useState<SearchStatus>('idle');
  const [searchHasMore, setSearchHasMore] = useState(false);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isPartyModalOpen, setIsPartyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isSupplierPaymentModalOpen, setIsSupplierPaymentModalOpen] = useState(false);
  const [isCustomerPaymentModalOpen, setIsCustomerPaymentModalOpen] = useState(false);
  const [isArchiveListModalOpen, setIsArchiveListModalOpen] = useState(false);
  const [isRecentSalesModalOpen, setIsRecentSalesModalOpen] = useState(false);
  const [isRecentSaleDetailsModalOpen, setIsRecentSaleDetailsModalOpen] = useState(false);
  const [isClearConfirmModalOpen, setIsClearConfirmModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<PosCatalogItem | null>(null);
  const [productPriceMode, setProductPriceMode] = useState<PriceMode>('retail');
  const [productPriceDraft, setProductPriceDraft] = useState('');
  const [productQuantityDraft, setProductQuantityDraft] = useState('1');
  const [productModalError, setProductModalError] = useState('');
  const [discountModeDraft, setDiscountModeDraft] = useState<DiscountMode>('percent');
  const [discountValueDraft, setDiscountValueDraft] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{
    mode: DiscountMode;
    value: number;
  } | null>(null);
  const [currencyMode, setCurrencyMode] = useState<'USD' | 'UZS'>('UZS');
  const [checkMode, setCheckMode] = useState<'check' | 'no-check' | null>(null);
  const [paymentMode, setPaymentMode] = useState<'cash' | 'terminal' | null>(null);
  const [contextData, setContextData] = useState<SalesWindowContextResponse | null>(null);
  const [banner, setBanner] = useState<BannerState | null>(null);
  const [isSavingSale, setIsSavingSale] = useState(false);
  const [isArchiveActionLoading, setIsArchiveActionLoading] = useState(false);
  const [isReturningSale, setIsReturningSale] = useState(false);
  const [returnSourceSale, setReturnSourceSale] = useState<ReturnSourceSale | null>(null);

  return {
    searchInputRef,
    lastFocusedEditableFieldRef,
    latestSearchRequestRef,
    latestPartyRequestRef,
    processedReturnSaleQueryRef,
    now,
    setNow,
    search,
    setSearch,
    searchMode,
    setSearchMode,
    noteText,
    setNoteText,
    rows,
    setRows,
    theme,
    setTheme,
    recommendations,
    setRecommendations,
    searchStatus,
    setSearchStatus,
    searchHasMore,
    setSearchHasMore,
    isDiscountModalOpen,
    setIsDiscountModalOpen,
    isProductModalOpen,
    setIsProductModalOpen,
    isPartyModalOpen,
    setIsPartyModalOpen,
    isSearchModalOpen,
    setIsSearchModalOpen,
    isSupplierPaymentModalOpen,
    setIsSupplierPaymentModalOpen,
    isCustomerPaymentModalOpen,
    setIsCustomerPaymentModalOpen,
    isArchiveListModalOpen,
    setIsArchiveListModalOpen,
    isRecentSalesModalOpen,
    setIsRecentSalesModalOpen,
    isRecentSaleDetailsModalOpen,
    setIsRecentSaleDetailsModalOpen,
    isClearConfirmModalOpen,
    setIsClearConfirmModalOpen,
    selectedProduct,
    setSelectedProduct,
    productPriceMode,
    setProductPriceMode,
    productPriceDraft,
    setProductPriceDraft,
    productQuantityDraft,
    setProductQuantityDraft,
    productModalError,
    setProductModalError,
    discountModeDraft,
    setDiscountModeDraft,
    discountValueDraft,
    setDiscountValueDraft,
    appliedDiscount,
    setAppliedDiscount,
    currencyMode,
    setCurrencyMode,
    checkMode,
    setCheckMode,
    paymentMode,
    setPaymentMode,
    contextData,
    setContextData,
    banner,
    setBanner,
    isSavingSale,
    setIsSavingSale,
    isArchiveActionLoading,
    setIsArchiveActionLoading,
    isReturningSale,
    setIsReturningSale,
    returnSourceSale,
    setReturnSourceSale,
  };
}
