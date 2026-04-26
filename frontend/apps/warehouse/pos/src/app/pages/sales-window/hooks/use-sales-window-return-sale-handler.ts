import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { requestSaleDocumentDetailsWithFallback } from '../services';
import { normalizeSalesCurrency, round2 } from '../utils';
import type {
  BannerState,
  PosRowItem,
  ReturnSourceSale,
  SaleDocumentResponse,
} from '../types';

type Params = {
  isReturningSale: boolean;
  setIsReturningSale: (value: boolean) => void;
  setBanner: (value: BannerState | null) => void;
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setCurrencyMode: (value: 'USD' | 'UZS') => void;
  setSelectedParty: (value: null) => void;
  setCheckMode: (value: 'check' | 'no-check' | null) => void;
  setPaymentMode: (value: 'cash' | 'terminal' | null) => void;
  setAppliedDiscount: (
    value:
      | {
          mode: 'percent' | 'amount';
          value: number;
        }
      | null,
  ) => void;
  setPartyPaymentAmountInput: (value: string) => void;
  setPartyDueDateInput: (value: string) => void;
  setReturnSourceSale: (value: ReturnSourceSale | null) => void;
  closeRecentSaleDetailsModal: () => void;
};

export function useSalesWindowReturnSaleHandler({
  isReturningSale,
  setIsReturningSale,
  setBanner,
  setRows,
  setCurrencyMode,
  setSelectedParty,
  setCheckMode,
  setPaymentMode,
  setAppliedDiscount,
  setPartyPaymentAmountInput,
  setPartyDueDateInput,
  setReturnSourceSale,
  closeRecentSaleDetailsModal,
}: Params) {
  return useCallback(
    async (saleId: number) => {
      if (isReturningSale) return;
      if (!Number.isInteger(saleId) || saleId <= 0) {
        setBanner({ tone: 'error', text: "Qaytarish uchun savdo hujjati noto'g'ri." });
        return;
      }
      setIsReturningSale(true);
      setBanner({ tone: 'info', text: 'Qaytarish hujjati yaratilmoqda...' });
      try {
        const sale =
          await requestSaleDocumentDetailsWithFallback<SaleDocumentResponse>(saleId);
        const saleStatus = String(sale.status ?? '').toLowerCase();
        if (saleStatus !== 'confirmed' && saleStatus !== 'returned_partial') {
          throw new Error(
            'Faqat tasdiqlangan yoki qisman qaytarilgan savdoni qaytarish mumkin.',
          );
        }
        const prefilledRows: PosRowItem[] = [];
        for (const line of Array.isArray(sale.lines) ? sale.lines : []) {
          const saleLineId = Number(line.id ?? 0);
          const bookVariantId = Number(line.bookVariantId ?? 0);
          const quantity = Math.max(0, Math.floor(Number(line.quantity ?? 0)));
          const returnedQuantity = Math.max(
            0,
            Math.floor(Number(line.returnedQuantity ?? 0)),
          );
          const remainingQuantity = Math.max(0, quantity - returnedQuantity);
          if (!saleLineId || !bookVariantId || remainingQuantity <= 0) continue;
          const lineTotal = Math.max(0, Number(line.lineTotal ?? 0));
          const unitPrice = Math.max(0, Number(line.unitPrice ?? 0));
          const refundPrice = quantity > 0 && lineTotal > 0 ? round2(lineTotal / quantity) : round2(unitPrice);
          if (refundPrice <= 0) continue;
          prefilledRows.push({
            variantId: -saleLineId,
            bookId: 0,
            code: String(line.barcodeSnapshot ?? '').trim() || `SL-${saleLineId}`,
            productName: String(line.titleSnapshot ?? '').trim() || `Variant #${bookVariantId}`,
            unit: 'dona',
            price: refundPrice,
            wholesalePrice: refundPrice,
            salePrice: refundPrice,
            retailPrice: refundPrice,
            totalStock: remainingQuantity,
            serial: String(line.barcodeSnapshot ?? '').trim() || `BV-${bookVariantId}`,
            quantity: remainingQuantity,
            priceTier: 'manual',
            sourceSaleLineId: saleLineId,
            sourceSaleId: Number(sale.id),
            actualBookVariantId: bookVariantId,
            maxReturnableQuantity: remainingQuantity,
          });
        }
        if (prefilledRows.length === 0) {
          throw new Error("Bu savdo bo'yicha qaytariladigan mahsulot qolmagan.");
        }
        const salePartyType =
          sale.partyType === 'customer' || sale.partyType === 'supplier' || sale.partyType === 'employee'
            ? sale.partyType
            : 'none';
        const salePartyId = Number(sale.partyId ?? 0);
        const currency = normalizeSalesCurrency(sale.currency);
        const exchangeRate = Number(sale.exchangeRate ?? 0);
        setRows(prefilledRows);
        setCurrencyMode(currency);
        setSelectedParty(null);
        setCheckMode(null);
        setPaymentMode(null);
        setAppliedDiscount(null);
        setPartyPaymentAmountInput('');
        setPartyDueDateInput('');
        setReturnSourceSale({
          id: Number(sale.id),
          documentNumber: sale.documentNumber,
          partyType: salePartyType,
          partyId: salePartyType === 'none' || salePartyId <= 0 ? undefined : salePartyId,
          currency,
          exchangeRate: currency === 'USD' && exchangeRate > 0 ? exchangeRate : undefined,
        });
        closeRecentSaleDetailsModal();
        setBanner({
          tone: 'info',
          text: `Qaytarish uchun #${sale.documentNumber} savdosi oynaga yuklandi.`,
        });
      } catch (error) {
        setBanner({
          tone: 'error',
          text: `Qaytarishda xato: ${toUserSafeError((error as Error)?.message ?? error, "Qaytarishni bajarib bo'lmadi.")}`,
        });
      } finally {
        setIsReturningSale(false);
      }
    },
    [
      closeRecentSaleDetailsModal,
      isReturningSale,
      setAppliedDiscount,
      setBanner,
      setCheckMode,
      setCurrencyMode,
      setIsReturningSale,
      setPartyDueDateInput,
      setPartyPaymentAmountInput,
      setPaymentMode,
      setRows,
      setReturnSourceSale,
      setSelectedParty,
    ],
  );
}
