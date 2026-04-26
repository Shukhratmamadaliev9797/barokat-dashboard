import { useCallback, useMemo } from 'react';
import { distributeDiscountAcrossLines, round2 } from '../utils';
import type {
  BannerState,
  CreateSaleDocumentPayload,
  PosCatalogItem,
  PosRowItem,
  ReturnSourceSale,
  SalesWindowContextResponse,
  SellerOption,
} from '../types';

type Params = {
  rows: PosRowItem[];
  contextData: SalesWindowContextResponse | null;
  currencyMode: 'USD' | 'UZS';
  checkMode: 'check' | 'no-check' | null;
  paymentMode: 'cash' | 'terminal' | null;
  selectedSeller: SellerOption | null;
  noteText: string;
  totalAfterDiscount: number;
  resolvedAppliedDiscountAmount: number;
  setBanner: (value: BannerState | null) => void;
  setRows: (value: PosRowItem[]) => void;
  setRecommendations: (value: PosCatalogItem[]) => void;
  setSearch: (value: string) => void;
  setAppliedDiscount: (value: { mode: 'percent' | 'amount'; value: number } | null) => void;
  setNoteText: (value: string) => void;
  setPartyPaymentAmountInput: (value: string) => void;
  setPartyDueDateInput: (value: string) => void;
  setReturnSourceSale: (value: ReturnSourceSale | null) => void;
};

export function useSalesWindowSalePayload(params: Params) {
  const {
    rows,
    contextData,
    currencyMode,
    checkMode,
    paymentMode,
    selectedSeller,
    noteText,
    totalAfterDiscount,
    resolvedAppliedDiscountAmount,
    setBanner,
    setRows,
    setRecommendations,
    setSearch,
    setAppliedDiscount,
    setNoteText,
    setPartyPaymentAmountInput,
    setPartyDueDateInput,
    setReturnSourceSale,
  } = params;

  const clearReturnMode = useCallback(() => setReturnSourceSale(null), [setReturnSourceSale]);
  const resetCart = useCallback(() => {
    setRows([]);
    setRecommendations([]);
    setSearch('');
    setAppliedDiscount(null);
    setNoteText('');
    setPartyPaymentAmountInput('');
    setPartyDueDateInput('');
    clearReturnMode();
  }, [clearReturnMode, setAppliedDiscount, setNoteText, setPartyDueDateInput, setPartyPaymentAmountInput, setRecommendations, setRows, setSearch]);

  const resolvedPartyPaymentAmount = useMemo(
    () => round2(totalAfterDiscount),
    [totalAfterDiscount],
  );
  const resolvedPartyDebtAmount = 0;
  const resolvedAmountToPay = resolvedPartyPaymentAmount;

  const buildSaleDocumentPayload = useCallback(
    (options: { requirePaymentSelection: boolean }) => {
      if (rows.length === 0) {
        setBanner({ tone: 'error', text: "Kamida bitta mahsulot qo'shing." });
        return null;
      }
      const usdRate = Number(contextData?.usdRate ?? 0);
      if (currencyMode === 'USD' && usdRate <= 0) {
        setBanner({ tone: 'error', text: 'USD kursi topilmadi. Avval context endpointni tekshiring.' });
        return null;
      }
      if (options.requirePaymentSelection && !checkMode) {
        setBanner({ tone: 'error', text: "Iltimos, 'Chek' yoki 'Cheksiz' holatini tanlang." });
        return null;
      }
      if (options.requirePaymentSelection && !paymentMode) {
        setBanner({ tone: 'error', text: "Iltimos, to'lov kanalini tanlang (Naqd/Terminal)." });
        return null;
      }
      if (!selectedSeller?.id) {
        setBanner({ tone: 'error', text: "Sotuvchi aniqlanmadi. Qayta login qilib ko'ring." });
        return null;
      }
      const lineDiscounts = distributeDiscountAcrossLines(rows, resolvedAppliedDiscountAmount);
      const amountToPay = resolvedAmountToPay;
      const payments: NonNullable<CreateSaleDocumentPayload['payments']> = [];
      if (amountToPay > 0 && paymentMode) {
        payments.push(
          paymentMode === 'cash'
            ? { method: currencyMode === 'USD' ? 'CASH_USD' : 'CASH_UZS', currency: currencyMode, amount: amountToPay, exchangeRate: currencyMode === 'USD' ? usdRate : undefined }
            : { method: currencyMode === 'USD' ? 'TRANSFER' : 'CARD', currency: currencyMode === 'USD' ? 'USD' : 'CARD', amount: amountToPay, exchangeRate: currencyMode === 'USD' ? usdRate : undefined },
        );
      }
      return {
        saleType: 'retail_cash',
        partyType: 'none',
        currency: currencyMode,
        sellerId: selectedSeller.id,
        receiptMode: checkMode ? (checkMode === 'check' ? 'check' : 'no_check') : undefined,
        paymentChannel: amountToPay > 0 ? (paymentMode ?? undefined) : undefined,
        walletCurrency: currencyMode,
        notes: noteText.trim() || undefined,
        lines: rows.map((row, index) => ({
          bookVariantId: row.variantId,
          barcodeSnapshot: row.serial,
          titleSnapshot: row.productName,
          quantity: row.quantity,
          unitPrice: round2(row.price),
          lineDiscount: round2(lineDiscounts[index] ?? 0),
          priceTier: row.priceTier,
        })),
        payments,
      } satisfies CreateSaleDocumentPayload;
    },
    [checkMode, contextData?.usdRate, currencyMode, noteText, paymentMode, resolvedAmountToPay, resolvedAppliedDiscountAmount, rows, selectedSeller, setBanner],
  );

  return {
    clearReturnMode,
    resetCart,
    resolvedPartyPaymentAmount,
    resolvedPartyDebtAmount,
    resolvedAmountToPay,
    buildSaleDocumentPayload,
  };
}
