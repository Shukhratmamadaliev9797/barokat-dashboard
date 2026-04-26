import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { ACTIONS } from '../constants';
import {
  createCurrencyAction,
  createWholesalePriceAction,
} from './use-sales-window-action-click.helpers';
import type {
  BannerState,
  PartyOption,
  PartyType,
  PosRowItem,
  ReturnSourceSale,
  SalesWindowContextResponse,
  SellerOption,
} from '../types';

type Params = {
  returnSourceSale: ReturnSourceSale | null;
  setBanner: (value: BannerState | null) => void;
  setPartyQuery: (value: string) => void;
  setPartyTab: (value: PartyType) => void;
  setIsPartyModalOpen: (value: boolean) => void;
  openDiscountModal: () => void;
  setIsSupplierPaymentModalOpen: (value: boolean) => void;
  setIsCustomerPaymentModalOpen: (value: boolean) => void;
  currencyMode: 'USD' | 'UZS';
  contextData: SalesWindowContextResponse | null;
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setAppliedDiscount: Dispatch<
    SetStateAction<
      | {
          mode: 'percent' | 'amount';
          value: number;
        }
      | null
    >
  >;
  discountModeDraft: 'percent' | 'amount';
  setDiscountValueDraft: Dispatch<SetStateAction<string>>;
  setProductPriceDraft: Dispatch<SetStateAction<string>>;
  setCurrencyMode: (value: 'USD' | 'UZS') => void;
  setCheckMode: (value: 'check' | 'no-check' | null) => void;
  setPaymentMode: (value: 'cash' | 'terminal' | null) => void;
  openClearConfirmModal: () => void;
  rows: PosRowItem[];
  handleArchiveSale: () => Promise<void>;
  openArchiveListModal: () => void;
  openRecentSalesModal: () => void;
  buildReceiptFromRows: (
    rows: PosRowItem[],
    discountAmount: number,
  ) => { lines: Array<{ id: string; title: string; quantity: number; unitPrice: number; lineTotal: number }>; discountTotal: number };
  resolvedAppliedDiscountAmount: number;
  totalAfterDiscount: number;
  openReceiptPreviewModal: (input: {
    title: string;
    currency: 'UZS' | 'USD';
    createdAtIso: string;
    lines: Array<{ id: string | number; title: string; quantity: number; unitPrice: number; lineTotal: number }>;
    grandTotal: number;
    discountAmount: number;
    sellerName?: string | null;
    partyName?: string | null;
  }) => void;
  selectedSeller: SellerOption | null;
  selectedParty: PartyOption | null;
};

export function useSalesWindowActionClick(params: Params) {
  const {
    returnSourceSale,
    setBanner,
    setPartyQuery,
    setPartyTab,
    setIsPartyModalOpen,
    openDiscountModal,
    setIsSupplierPaymentModalOpen,
    setIsCustomerPaymentModalOpen,
    currencyMode,
    contextData,
    setRows,
    setAppliedDiscount,
    discountModeDraft,
    setDiscountValueDraft,
    setProductPriceDraft,
    setCurrencyMode,
    setCheckMode,
    setPaymentMode,
    openClearConfirmModal,
    rows,
    handleArchiveSale,
    openArchiveListModal,
    openRecentSalesModal,
    buildReceiptFromRows,
    resolvedAppliedDiscountAmount,
    totalAfterDiscount,
    openReceiptPreviewModal,
    selectedSeller,
    selectedParty,
  } = params;

  return useCallback(
    (action: (typeof ACTIONS)[number]) => {
      if (action.key === 'customer') {
        return () => {
          if (returnSourceSale) return setBanner({ tone: 'info', text: "Qaytarish rejimida haridorni o'zgartirib bo'lmaydi." });
          setPartyQuery('');
          setPartyTab('customer');
          setIsPartyModalOpen(true);
        };
      }
      if (action.key === 'discount') {
        return () =>
          returnSourceSale
            ? setBanner({ tone: 'info', text: "Qaytarish rejimida chegirma qo'llab bo'lmaydi." })
            : openDiscountModal();
      }
      if (action.key === 'supplier-payment') return () => setIsSupplierPaymentModalOpen(true);
      if (action.key === 'customer-payment') return () => setIsCustomerPaymentModalOpen(true);
      if (action.key === 'currency')
        return createCurrencyAction({
          returnSourceSale,
          currencyMode,
          contextData,
          setRows,
          setAppliedDiscount,
          discountModeDraft,
          setDiscountValueDraft,
          setProductPriceDraft,
          setCurrencyMode,
          setBanner: (value) => setBanner(value),
        });
      if (action.key === 'check') return () => setCheckMode('check');
      if (action.key === 'no-check') return () => setCheckMode('no-check');
      if (action.key === 'cash') return () => setPaymentMode('cash');
      if (action.key === 'terminal') return () => setPaymentMode('terminal');
      if (action.key === 'clear') return openClearConfirmModal;
      if (action.key === 'wholesale-price')
        return createWholesalePriceAction({
          returnSourceSale,
          rows,
          setRows,
          setBanner: (value) => setBanner(value),
        });
      if (action.key === 'archive') return () => { if (returnSourceSale) return setBanner({ tone: 'info', text: 'Qaytarish rejimida arxivlash mumkin emas.' }); void handleArchiveSale(); };
      if (action.key === 'unarchive') return openArchiveListModal;
      if (action.key === 'sales-history' || action.key === 'return') return openRecentSalesModal;
      if (action.key === 'print-check') {
        return () => {
          if (rows.length === 0) return setBanner({ tone: 'error', text: "Avval savatga mahsulot qo'shing." });
          const draftReceipt = buildReceiptFromRows(rows, resolvedAppliedDiscountAmount);
          openReceiptPreviewModal({
            title: 'Savdo tugatilmagan chek',
            currency: currencyMode,
            createdAtIso: new Date().toISOString(),
            lines: draftReceipt.lines,
            grandTotal: totalAfterDiscount,
            discountAmount: draftReceipt.discountTotal,
            sellerName: selectedSeller?.displayName ?? selectedSeller?.username,
            partyName: selectedParty?.name ?? null,
          });
        };
      }
      return undefined;
    },
    [
      returnSourceSale,
      setBanner,
      setPartyQuery,
      setPartyTab,
      setIsPartyModalOpen,
      openDiscountModal,
      setIsSupplierPaymentModalOpen,
      setIsCustomerPaymentModalOpen,
      currencyMode,
      contextData?.usdRate,
      setRows,
      setAppliedDiscount,
      discountModeDraft,
      setDiscountValueDraft,
      setProductPriceDraft,
      setCurrencyMode,
      setCheckMode,
      setPaymentMode,
      openClearConfirmModal,
      handleArchiveSale,
      openArchiveListModal,
      openRecentSalesModal,
      rows,
      buildReceiptFromRows,
      resolvedAppliedDiscountAmount,
      totalAfterDiscount,
      openReceiptPreviewModal,
      selectedSeller,
      selectedParty,
    ],
  );
}
