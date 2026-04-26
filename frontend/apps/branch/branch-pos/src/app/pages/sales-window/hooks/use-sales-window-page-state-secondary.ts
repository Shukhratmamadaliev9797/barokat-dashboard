import { useState } from 'react';
import { LAST_ARCHIVED_SALE_STORAGE_KEY } from '../constants';
import type {
  ArchivedSaleDetailsState,
  ArchivedSaleRef,
  PartyOption,
  PartyType,
  ReceiptPreviewState,
  ReceiptTemplateResponse,
  SaleDocumentListItemResponse,
  SearchStatus,
  SellerOption,
} from '../types';

export function useSalesWindowPageStateSecondary() {
  const [archiveListStatus, setArchiveListStatus] = useState<SearchStatus>('idle');
  const [archivedSales, setArchivedSales] = useState<SaleDocumentListItemResponse[]>([]);
  const [recentSalesStatus, setRecentSalesStatus] = useState<SearchStatus>('idle');
  const [recentSales, setRecentSales] = useState<SaleDocumentListItemResponse[]>([]);
  const [recentSaleCustomerNames, setRecentSaleCustomerNames] = useState<Record<number, string>>({});
  const [selectedRecentSale, setSelectedRecentSale] = useState<SaleDocumentListItemResponse | null>(null);
  const [selectedRecentSaleDetails, setSelectedRecentSaleDetails] =
    useState<ArchivedSaleDetailsState>({
      isLoading: false,
      error: null,
      lines: [],
    });
  const [archivedSaleDetails, setArchivedSaleDetails] =
    useState<Record<number, ArchivedSaleDetailsState>>({});
  const [lastArchivedSale, setLastArchivedSale] = useState<ArchivedSaleRef | null>(() => {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(LAST_ARCHIVED_SALE_STORAGE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as { id?: unknown; documentNumber?: unknown };
      const id = Number(parsed.id);
      const documentNumber = String(parsed.documentNumber ?? '').trim();
      if (!Number.isInteger(id) || id <= 0 || !documentNumber) return null;
      return { id, documentNumber };
    } catch {
      return null;
    }
  });
  const [selectedSeller, setSelectedSeller] = useState<SellerOption | null>(null);
  const [sellerStatus, setSellerStatus] = useState<SearchStatus>('loading');
  const [partyOptions, setPartyOptions] = useState<PartyOption[]>([]);
  const [selectedParty, setSelectedParty] = useState<PartyOption | null>(null);
  const [partyStatus, setPartyStatus] = useState<SearchStatus>('idle');
  const [isPartySearchPending, setIsPartySearchPending] = useState(false);
  const [partyQuery, setPartyQuery] = useState('');
  const [partyTab, setPartyTab] = useState<PartyType>('customer');
  const [partyPaymentAmountInput, setPartyPaymentAmountInput] = useState('');
  const [partyDueDateInput, setPartyDueDateInput] = useState('');
  const [receiptTemplate, setReceiptTemplate] = useState<ReceiptTemplateResponse | null>(null);
  const [editingSaleId, setEditingSaleId] = useState<number | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<ReceiptPreviewState>({
    isOpen: false,
    title: 'Chek preview',
    documentNumber: null,
    createdAtIso: new Date().toISOString(),
    currency: 'UZS',
    sellerName: null,
    partyName: null,
    discountAmount: 0,
    lines: [],
    grandTotal: 0,
  });

  return {
    archiveListStatus,
    setArchiveListStatus,
    archivedSales,
    setArchivedSales,
    recentSalesStatus,
    setRecentSalesStatus,
    recentSales,
    setRecentSales,
    recentSaleCustomerNames,
    setRecentSaleCustomerNames,
    selectedRecentSale,
    setSelectedRecentSale,
    selectedRecentSaleDetails,
    setSelectedRecentSaleDetails,
    archivedSaleDetails,
    setArchivedSaleDetails,
    lastArchivedSale,
    setLastArchivedSale,
    selectedSeller,
    setSelectedSeller,
    sellerStatus,
    setSellerStatus,
    partyOptions,
    setPartyOptions,
    selectedParty,
    setSelectedParty,
    partyStatus,
    setPartyStatus,
    isPartySearchPending,
    setIsPartySearchPending,
    partyQuery,
    setPartyQuery,
    partyTab,
    setPartyTab,
    partyPaymentAmountInput,
    setPartyPaymentAmountInput,
    partyDueDateInput,
    setPartyDueDateInput,
    receiptTemplate,
    setReceiptTemplate,
    editingSaleId,
    setEditingSaleId,
    receiptPreview,
    setReceiptPreview,
  };
}

