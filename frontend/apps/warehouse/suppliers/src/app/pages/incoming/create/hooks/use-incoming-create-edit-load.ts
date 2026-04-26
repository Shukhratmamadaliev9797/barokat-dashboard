import { useEffect, useRef } from 'react';
import { normalizeApiBaseUrl } from '../../services/incoming.api';
import { Be, bt, formatDateTimeLocalInput, resolveSelectedUnit } from '../utils';
import type {
  IncomingCreateRow,
  IncomingCurrency,
  SupplierListItem,
} from '../types/incoming-create.types';

type UseIncomingCreateEditLoadParams = {
  isEditMode: boolean;
  editReceiptId: number;
  suppliers: SupplierListItem[];
  onCurrencyChange: (value: IncomingCurrency) => void;
  onReceivedAtChange: (value: string) => void;
  onExtraCostChange: (value: string) => void;
  onPaymentAmountChange: (value: string) => void;
  onDueDateChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onUsdRateChange: (value: string) => void;
  onSupplierChange: (supplierName: string, supplierId?: number) => void;
  hydrateRows: (rows: IncomingCreateRow[], nextAutoId: number) => void;
  reloadSignal?: number;
  onEditLoadStart?: () => void;
  onEditLoadSuccess?: () => void;
  onEditLoadError?: (message: string) => void;
};

function toRows(lines: any[], variants: any[], books: any[], currency: IncomingCurrency): IncomingCreateRow[] {
  const titleMap = new Map(books.map((book) => [Number(book.id), String(book.title ?? '').trim()]));
  const variantMap = new Map(
    variants.map((variant) => [Number(variant.id), { ...variant, title: titleMap.get(Number(variant.bookId)) || '' }]),
  );

  return lines.map((line, index) => {
    const variant = variantMap.get(Number(line.bookVariantId));
    return {
      id: index + 1,
      bookVariantId: Number(line.bookVariantId),
      barcode: String(variant?.barcode ?? ''),
      title: String(variant?.title ?? ''),
      unit: resolveSelectedUnit(variant, variant),
      stock: String(variant?.currentStock ?? 0),
      batch: String(line.lotNumber ?? ''),
      quantity: String(Math.max(0, Number(line.quantity ?? 0))),
      supplierPrice: Be(String(line.supplierPrice ?? ''), currency),
      supplierAmount: '',
      extraPerUnit: Be(String(line.extraCostPerUnit ?? ''), currency),
      extraAmount: '',
      incomingPrice: Be(String(line.incomingPrice ?? ''), currency),
      incomingAmount: '',
      wholesalePercent: String(line.wholesalePercent ?? ''),
      wholesalePrice: Be(String(line.wholesalePrice ?? ''), currency),
      wholesaleAmount: '',
      salePercent: '',
      salePrice: Be(String(line.salePrice ?? ''), currency),
      saleAmount: '',
      retailPercent: '',
      retailPrice: Be(String(line.retailPrice ?? ''), currency),
      retailAmount: '',
      printLabel: Boolean(line.printLabel),
      incomingPriceManual: false,
      wholesalePriceManual: false,
      salePriceManual: false,
      retailPriceManual: false,
    };
  });
}

export function useIncomingCreateEditLoad({
  isEditMode,
  editReceiptId,
  suppliers,
  onCurrencyChange,
  onReceivedAtChange,
  onExtraCostChange,
  onPaymentAmountChange,
  onDueDateChange,
  onNotesChange,
  onUsdRateChange,
  onSupplierChange,
  hydrateRows,
  reloadSignal = 0,
  onEditLoadStart,
  onEditLoadSuccess,
  onEditLoadError,
}: UseIncomingCreateEditLoadParams) {
  const loadedReceiptIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isEditMode) {
      loadedReceiptIdRef.current = null;
    }
  }, [isEditMode]);

  useEffect(() => {
    loadedReceiptIdRef.current = null;
  }, [reloadSignal]);

  useEffect(() => {
    if (!isEditMode) return;
    if (loadedReceiptIdRef.current === editReceiptId) return;
    loadedReceiptIdRef.current = editReceiptId;
    let isCancelled = false;
    void (async () => {
      try {
        onEditLoadStart?.();
        const apiBase = normalizeApiBaseUrl();
        const response = await fetch(`${apiBase}/purchase-receipts/${editReceiptId}`, {
          credentials: 'include',
        });
        if (!response.ok) {
          onEditLoadError?.("Tahrirlash uchun kirim ma'lumotini yuklab bo'lmadi");
          return;
        }
        const payload = await response.json().catch(() => null);
        if (!payload || isCancelled) return;

        const currency: IncomingCurrency = payload.purchaseCurrency === 'USD' ? 'USD' : 'UZS';
        onCurrencyChange(currency);
        onReceivedAtChange(formatDateTimeLocalInput(payload.createdAt) || formatDateTimeLocalInput(new Date()));
        onExtraCostChange(Be(String(payload.totalExtraCost ?? ''), currency));
        onPaymentAmountChange(Be(String(payload.supplierPaymentAmount ?? ''), currency));
        onDueDateChange(payload.dueDate ? String(payload.dueDate).slice(0, 10) : '');
        onNotesChange(String(payload.notes ?? ''));
        onUsdRateChange(currency === 'USD' ? bt(String(payload.exchangeRate ?? '')) : '');

        const supplierId = Number(payload.supplierId ?? 0);
        const knownSupplier = suppliers.find((item) => item.id === supplierId);
        if (knownSupplier) {
          onSupplierChange(knownSupplier.name, knownSupplier.id);
        } else if (supplierId > 0) {
          const supplierRes = await fetch(`${apiBase}/suppliers/${supplierId}`, { credentials: 'include' });
          if (supplierRes.ok) {
            const supplierPayload = await supplierRes.json().catch(() => null);
            onSupplierChange(String(supplierPayload?.name ?? ''), supplierId);
          }
        }

        const lines = Array.isArray(payload?.lines) ? payload.lines : [];
        const [variantsRes, booksRes] = await Promise.all([
          fetch(`${apiBase}/book-variants`, { credentials: 'include' }),
          fetch(`${apiBase}/books`, { credentials: 'include' }),
        ]);
        const variantsPayload = variantsRes.ok ? await variantsRes.json().catch(() => []) : [];
        const booksPayload = booksRes.ok ? await booksRes.json().catch(() => []) : [];
        const variants = Array.isArray(variantsPayload?.data) ? variantsPayload.data : variantsPayload;
        const books = Array.isArray(booksPayload?.data) ? booksPayload.data : booksPayload;
        const rows = toRows(lines, variants ?? [], books ?? [], currency);
        hydrateRows(rows, rows.length + 1);
        onEditLoadSuccess?.();
      } catch {
        onEditLoadError?.("Tahrirlash uchun kirim ma'lumotini yuklab bo'lmadi");
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, [
    editReceiptId,
    isEditMode,
    reloadSignal,
  ]);
}
