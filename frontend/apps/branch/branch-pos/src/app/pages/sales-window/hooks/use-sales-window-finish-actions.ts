import { useCallback } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { requestJson, requestSaleReturnJsonWithFallback } from '../services';
import { round2 } from '../utils';
import type {
  BannerState,
  CreateSaleDocumentPayload,
  CreateSaleReturnPayload,
  PartyOption,
  PosRowItem,
  ReturnSourceSale,
  SaleDocumentResponse,
  SaleReturnResponse,
  SellerOption,
} from '../types';

type Params = {
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  returnSourceSale: ReturnSourceSale | null;
  rows: PosRowItem[];
  noteText: string;
  currencyMode: 'USD' | 'UZS';
  selectedSeller: SellerOption | null;
  selectedParty: PartyOption | null;
  totalAfterDiscount: number;
  editingSaleId: number | null;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  setBanner: (value: BannerState | null) => void;
  setIsSavingSale: (value: boolean) => void;
  setCheckMode: (value: 'check' | 'no-check' | null) => void;
  setPaymentMode: (value: 'cash' | 'terminal' | null) => void;
  setAppliedDiscount: (value: { mode: 'percent' | 'amount'; value: number } | null) => void;
  setEditingSaleId: (value: number | null) => void;
  resetCart: () => void;
  checkMode: 'check' | 'no-check' | null;
  buildSaleDocumentPayload: (
    options: { requirePaymentSelection: boolean },
  ) => CreateSaleDocumentPayload | null;
  openReceiptPreviewModal: (input: {
    title: string;
    documentNumber?: string | null;
    createdAtIso?: string;
    currency: 'UZS' | 'USD';
    lines: Array<{ id: number | string; title: string; quantity: number; unitPrice: number; lineTotal: number }>;
    grandTotal: number;
    discountAmount?: number;
    sellerName?: string | null;
    partyName?: string | null;
  }) => void;
  buildReceiptLinesFromSale: (
    lines: NonNullable<SaleDocumentResponse['lines']>,
  ) => { lines: Array<{ id: number | string; title: string; quantity: number; unitPrice: number; lineTotal: number }>; discountTotal: number };
  saveReceiptToHistoryCache: (input: {
    saleId: number;
    documentNumber: string;
    createdAtIso: string;
    currency: 'UZS' | 'USD';
    lines: Array<{ id: number | string; title: string; quantity: number; unitPrice: number; lineTotal: number }>;
    grandTotal: number;
  }) => void;
};

export function useSalesWindowFinishActions({
  isSavingSale,
  isArchiveActionLoading,
  returnSourceSale,
  rows,
  noteText,
  currencyMode,
  selectedSeller,
  selectedParty,
  totalAfterDiscount,
  editingSaleId,
  navigate,
  setBanner,
  setIsSavingSale,
  setCheckMode,
  setPaymentMode,
  setAppliedDiscount,
  setEditingSaleId,
  resetCart,
  checkMode,
  buildSaleDocumentPayload,
  openReceiptPreviewModal,
  buildReceiptLinesFromSale,
  saveReceiptToHistoryCache,
}: Params) {
  const handleFinishReturn = useCallback(async () => {
    if (isSavingSale || isArchiveActionLoading || !returnSourceSale) return;
    const returnRows = rows.filter((row) => Math.max(0, Math.floor(Number(row.quantity ?? 0))) > 0);
    if (returnRows.length === 0) {
      setBanner({ tone: 'error', text: 'Qaytarish uchun kamida bitta mahsulot miqdorini kiriting.' });
      return;
    }
    const invalidRow = returnRows.find((row) => {
      const quantity = Math.max(0, Math.floor(Number(row.quantity ?? 0)));
      const maxReturnable = Math.max(0, Math.floor(Number(row.maxReturnableQuantity ?? 0)));
      return !row.sourceSaleLineId || !row.actualBookVariantId || quantity <= 0 || quantity > maxReturnable || row.sourceSaleId !== returnSourceSale.id;
    });
    if (invalidRow) {
      setBanner({ tone: 'error', text: 'Qaytarish satrlarida xatolik bor. Miqdor yoki tanlangan savdoni tekshiring.' });
      return;
    }
    const payload: CreateSaleReturnPayload = {
      saleDocumentId: returnSourceSale.id,
      mode: 'linked',
      partyType: returnSourceSale.partyType,
      partyId: returnSourceSale.partyType === 'none' ? undefined : Number(returnSourceSale.partyId ?? 0) > 0 ? Number(returnSourceSale.partyId) : undefined,
      currency: returnSourceSale.currency,
      exchangeRate: returnSourceSale.currency === 'USD' && Number(returnSourceSale.exchangeRate ?? 0) > 0 ? Number(returnSourceSale.exchangeRate) : undefined,
      refundMethod: 'DEBT_BOOK',
      reason: noteText.trim() || `POS savdo oynasidan qaytarildi: #${returnSourceSale.documentNumber}`,
      lines: returnRows.map((row) => ({
        saleDocumentLineId: Number(row.sourceSaleLineId),
        bookVariantId: Number(row.actualBookVariantId),
        quantity: Math.max(0, Math.floor(Number(row.quantity ?? 0))),
        refundPrice: Math.max(0, round2(Number(row.price ?? 0))),
        restockMode: 'to_stock',
      })),
    };
    setIsSavingSale(true);
    setBanner({ tone: 'info', text: 'Qaytarish hujjati yaratilmoqda...' });
    try {
      const created = await requestSaleReturnJsonWithFallback<SaleReturnResponse>('/sale-returns', { method: 'POST', body: JSON.stringify(payload) });
      const confirmed = await requestSaleReturnJsonWithFallback<SaleReturnResponse>(`/sale-returns/${created.id}/confirm`, { method: 'POST' });
      setBanner({ tone: 'success', text: `Qaytarish tasdiqlandi: #${confirmed.documentNumber}` });
      resetCart();
      setCheckMode(null);
      setPaymentMode(null);
    } catch (error) {
      setBanner({ tone: 'error', text: `Qaytarishda xato: ${toUserSafeError((error as Error)?.message ?? error, "Qaytarishni bajarib bo'lmadi.")}` });
    } finally {
      setIsSavingSale(false);
    }
  }, [isSavingSale, isArchiveActionLoading, returnSourceSale, rows, setBanner, noteText, setIsSavingSale, resetCart, setCheckMode, setPaymentMode]);

  const handleFinishSale = useCallback(async () => {
    if (isSavingSale || isArchiveActionLoading) return;
    if (returnSourceSale) return void (await handleFinishReturn());
    const payload = buildSaleDocumentPayload({ requirePaymentSelection: true });
    if (!payload) return;
    const isEditMode = Number.isInteger(Number(editingSaleId ?? 0)) && Number(editingSaleId ?? 0) > 0;
    setIsSavingSale(true);
    setBanner({ tone: 'info', text: isEditMode ? 'Qoralama savdo hujjati yangilanmoqda...' : 'Savdo hujjati yaratilmoqda...' });
    try {
      const created = isEditMode
        ? await requestJson<SaleDocumentResponse>(`/sale-documents/${Number(editingSaleId)}`, { method: 'PATCH', body: JSON.stringify(payload) })
        : await requestJson<SaleDocumentResponse>('/sale-documents', { method: 'POST', body: JSON.stringify(payload) });
      const confirmed = await requestJson<SaleDocumentResponse>(`/sale-documents/${created.id}/confirm`, { method: 'POST' });
      const receiptData = buildReceiptLinesFromSale(confirmed.lines ?? []);
      const receiptGrandTotal = round2(Number(confirmed.grandTotal ?? totalAfterDiscount));
      saveReceiptToHistoryCache({
        saleId: confirmed.id,
        documentNumber: confirmed.documentNumber,
        createdAtIso: new Date().toISOString(),
        currency: currencyMode,
        lines: receiptData.lines,
        grandTotal: receiptGrandTotal,
      });
      if (checkMode === 'check') {
        openReceiptPreviewModal({
          title: 'Savdo cheki',
          documentNumber: confirmed.documentNumber,
          createdAtIso: new Date().toISOString(),
          currency: currencyMode,
          lines: receiptData.lines,
          grandTotal: receiptGrandTotal,
          discountAmount: receiptData.discountTotal,
          sellerName: selectedSeller?.displayName ?? selectedSeller?.username,
          partyName: selectedParty?.name ?? null,
        });
      }
      setBanner({ tone: 'success', text: isEditMode ? `Savdo tahrirlanib yakunlandi: #${confirmed.documentNumber}` : `Savdo yakunlandi: #${confirmed.documentNumber}` });
      resetCart();
      setEditingSaleId(null);
      if (isEditMode) navigate('/branch/pos/sales-window', { replace: true });
      setCheckMode(null);
      setPaymentMode(null);
      setAppliedDiscount(null);
    } catch (error) {
      setBanner({ tone: 'error', text: `Savdoni tugatishda xato: ${toUserSafeError((error as Error)?.message ?? error, "Savdoni yakunlab bo'lmadi.")}` });
    } finally {
      setIsSavingSale(false);
    }
  }, [isSavingSale, isArchiveActionLoading, returnSourceSale, handleFinishReturn, buildSaleDocumentPayload, editingSaleId, setBanner, setIsSavingSale, buildReceiptLinesFromSale, totalAfterDiscount, saveReceiptToHistoryCache, currencyMode, checkMode, openReceiptPreviewModal, selectedSeller, selectedParty, resetCart, setEditingSaleId, navigate, setCheckMode, setPaymentMode, setAppliedDiscount]);

  return { handleFinishReturn, handleFinishSale };
}
