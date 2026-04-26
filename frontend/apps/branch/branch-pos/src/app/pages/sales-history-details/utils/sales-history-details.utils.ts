import type {
  ReceiptPreviewLine,
  SaleBreakdownLine,
  SaleDocumentLine,
  SaleDocumentDetails,
  SaleReturnLineItem,
  SaleDocumentStatus,
} from '../types/sales-history-details.types';

export function extractErrorMessage(value: unknown): string {
  if (!value) return 'Noma`lum xatolik';
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    const maybe = value as { message?: unknown; error?: unknown };
    if (typeof maybe.message === 'string') return maybe.message;
    if (Array.isArray(maybe.message) && maybe.message.length > 0)
      return String(maybe.message[0]);
    if (typeof maybe.error === 'string') return maybe.error;
  }
  return 'Noma`lum xatolik';
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatAmount(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount ?? 0));
  return `${formatted} ${currency}`;
}

export function statusLabel(status: SaleDocumentStatus): string {
  switch (status) {
    case 'draft':
      return 'Qoralama';
    case 'archived':
      return 'Arxiv';
    case 'confirmed':
      return 'Tasdiqlangan';
    case 'cancelled':
      return 'Bekor qilingan';
    case 'returned_partial':
      return 'Qisman qaytgan';
    case 'returned_full':
      return "To'liq qaytgan";
    default:
      return status;
  }
}

export function resolveFromRecord(source: unknown, keys: string[]): string {
  if (!source || typeof source !== 'object') return '-';
  const record = source as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '-';
}

function isNumericOnly(value: string): boolean {
  return /^[0-9]+$/.test(value.trim());
}

export function resolveSellerName(source: unknown): string {
  const raw = resolveFromRecord(source, [
    'sellerName',
    'sellerFullName',
    'seller',
    'createdByName',
    'cashierName',
    'employeeName',
  ]);
  if (!raw || raw === '-' || isNumericOnly(raw)) return '-';
  return raw;
}

export function partyTypeLabel(value: string): string {
  if (value === 'customer') return 'Haridor';
  if (value === 'supplier') return "Ta'minotchi";
  return '-';
}

export function priceTierLabel(value: SaleDocumentLine['priceTier']): string {
  if (value === 'wholesale') return 'Ulgurji';
  if (value === 'retail' || value === 'sale') return 'Chakana';
  return '-';
}

export function normalizeReceiptCurrency(value: unknown): 'UZS' | 'USD' {
  return String(value ?? '').toUpperCase() === 'USD' ? 'USD' : 'UZS';
}

export function toReceiptLines(lines: SaleDocumentLine[]): ReceiptPreviewLine[] {
  return lines.map((line, index) => {
    const quantity = Math.max(0, Number(line.quantity ?? 0));
    const unitPrice = Number(line.unitPrice ?? 0);
    const lineTotal =
      Number(line.lineTotal ?? 0) > 0
        ? Number(line.lineTotal ?? 0)
        : quantity * unitPrice;
    return {
      id: line.id ?? `${index + 1}`,
      title: String(line.titleSnapshot ?? '').trim() || `Variant #${line.bookVariantId}`,
      quantity,
      unitPrice,
      lineTotal,
    };
  });
}

export function buildSaleBreakdown(
  data: SaleDocumentDetails | null,
  linkedReturnLines: SaleReturnLineItem[],
): { returnedProductRows: SaleBreakdownLine[]; remainingProductRows: SaleBreakdownLine[] } {
  if (!data) return { returnedProductRows: [], remainingProductRows: [] };

  const returnedQtyByLineId = new Map<number, number>();
  const returnedAmountByLineId = new Map<number, number>();
  const returnedQtyByVariantId = new Map<number, number>();
  const returnedAmountByVariantId = new Map<number, number>();

  for (const line of linkedReturnLines) {
    const quantity = Number(line.quantity ?? 0);
    const refundTotalAmount = Number(line.refundTotal ?? 0);
    const saleLineId = Number(line.saleDocumentLineId ?? 0);
    const variantId = Number(line.bookVariantId ?? 0);

    if (saleLineId > 0) {
      returnedQtyByLineId.set(
        saleLineId,
        (returnedQtyByLineId.get(saleLineId) ?? 0) + quantity,
      );
      returnedAmountByLineId.set(
        saleLineId,
        (returnedAmountByLineId.get(saleLineId) ?? 0) + refundTotalAmount,
      );
      continue;
    }

    if (variantId > 0) {
      returnedQtyByVariantId.set(
        variantId,
        (returnedQtyByVariantId.get(variantId) ?? 0) + quantity,
      );
      returnedAmountByVariantId.set(
        variantId,
        (returnedAmountByVariantId.get(variantId) ?? 0) + refundTotalAmount,
      );
    }
  }

  const variantQtyPool = new Map(returnedQtyByVariantId);
  const variantAmountPool = new Map(returnedAmountByVariantId);
  const returnedRows: SaleBreakdownLine[] = [];
  const remainingRows: SaleBreakdownLine[] = [];

  for (const saleLine of data.lines) {
    const soldQuantity = Number(saleLine.quantity ?? 0);
    const soldLineTotal = Number(saleLine.lineTotal ?? 0);
    let returnedQuantity = returnedQtyByLineId.get(saleLine.id) ?? 0;
    let returnedLineTotal = returnedAmountByLineId.get(saleLine.id) ?? 0;

    if (returnedQuantity <= 0 && saleLine.bookVariantId > 0) {
      const poolQty = variantQtyPool.get(saleLine.bookVariantId) ?? 0;
      const poolAmount = variantAmountPool.get(saleLine.bookVariantId) ?? 0;
      if (poolQty > 0 || poolAmount > 0) {
        const qtyTaken = Math.min(soldQuantity, Math.max(0, poolQty));
        const amountTaken =
          poolQty > 0
            ? (Math.max(0, poolAmount) * qtyTaken) / poolQty
            : Math.min(soldLineTotal, Math.max(0, poolAmount));
        returnedQuantity = qtyTaken;
        returnedLineTotal = amountTaken;
        variantQtyPool.set(saleLine.bookVariantId, Math.max(0, poolQty - qtyTaken));
        variantAmountPool.set(
          saleLine.bookVariantId,
          Math.max(0, poolAmount - amountTaken),
        );
      }
    }

    const safeReturnedQuantity = Math.max(0, Math.min(soldQuantity, returnedQuantity));
    const proportionalAmount =
      soldQuantity > 0 ? (soldLineTotal * safeReturnedQuantity) / soldQuantity : 0;
    const safeReturnedLineTotal = Math.max(
      0,
      Math.min(soldLineTotal, returnedLineTotal > 0 ? returnedLineTotal : proportionalAmount),
    );

    const remainingQuantity = Math.max(0, soldQuantity - safeReturnedQuantity);
    const remainingLineTotal = Math.max(0, soldLineTotal - safeReturnedLineTotal);

    if (safeReturnedQuantity > 0) {
      returnedRows.push({
        id: saleLine.id,
        bookVariantId: saleLine.bookVariantId,
        titleSnapshot: saleLine.titleSnapshot,
        priceTier: saleLine.priceTier,
        unitPrice: Number(saleLine.unitPrice ?? 0),
        quantity: safeReturnedQuantity,
        lineTotal: safeReturnedLineTotal,
      });
    }

    if (remainingQuantity > 0) {
      remainingRows.push({
        id: saleLine.id,
        bookVariantId: saleLine.bookVariantId,
        titleSnapshot: saleLine.titleSnapshot,
        priceTier: saleLine.priceTier,
        unitPrice: Number(saleLine.unitPrice ?? 0),
        quantity: remainingQuantity,
        lineTotal: remainingLineTotal,
      });
    }
  }

  return { returnedProductRows: returnedRows, remainingProductRows: remainingRows };
}
