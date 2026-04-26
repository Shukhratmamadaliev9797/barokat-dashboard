import { formatUsdInput, formatUzsInput } from '@frontend-nx2/ui';
import type {
  EditableField,
  PosCatalogItem,
  PosRowItem,
  SaleDocumentResponse,
} from '../types';

export function isEditableField(
  target: EventTarget | null,
): target is EditableField {
  if (typeof window === 'undefined') return false;
  if (target instanceof HTMLTextAreaElement) {
    return !target.disabled && !target.readOnly;
  }
  if (target instanceof HTMLInputElement) {
    const blockedTypes = new Set([
      'button',
      'submit',
      'reset',
      'checkbox',
      'radio',
      'file',
    ]);
    return (
      !target.disabled && !target.readOnly && !blockedTypes.has(target.type)
    );
  }
  return false;
}

export function readSelection(field: EditableField) {
  const start =
    typeof field.selectionStart === 'number'
      ? field.selectionStart
      : field.value.length;
  const end =
    typeof field.selectionEnd === 'number'
      ? field.selectionEnd
      : field.value.length;
  return { start, end };
}

function setSelection(field: EditableField, position: number) {
  try {
    field.setSelectionRange(position, position);
  } catch {
    // type="number" inputs can throw in some browsers
  }
}

export function setFieldValue(
  field: EditableField,
  value: string,
  caretPosition: number,
) {
  const proto =
    field instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
  if (descriptor?.set) {
    descriptor.set.call(field, value);
  } else {
    field.value = value;
  }
  field.dispatchEvent(new Event('input', { bubbles: true }));
  setSelection(field, caretPosition);
}

export function round2(value: number): number {
  return Number(value.toFixed(2));
}

export function roundByCurrency(value: number, currency: 'UZS' | 'USD'): number {
  if (!Number.isFinite(value)) return 0;
  return currency === 'USD' ? round2(value) : Math.round(value);
}

export function getCurrencyConversionFactor(
  from: 'UZS' | 'USD',
  to: 'UZS' | 'USD',
  usdRate: number,
): number | null {
  if (from === to) return 1;
  if (!Number.isFinite(usdRate) || usdRate <= 0) return null;
  if (from === 'UZS' && to === 'USD') return 1 / usdRate;
  return usdRate;
}

export function toNumber(value: string | number | null | undefined): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  if (typeof value !== 'string') return 0;
  const normalized = value.replace(/,/g, '.').trim();
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatPartyPaymentInput(
  raw: string,
  currency: 'UZS' | 'USD',
): string {
  if (currency === 'USD') return formatUsdInput(raw, 2);
  return formatUzsInput(raw, 0);
}

export function normalizeSearchText(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizeSearchCode(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

export function toRowSnapshot(product: PosCatalogItem): PosCatalogItem {
  return {
    variantId: product.variantId,
    bookId: product.bookId,
    code: product.code,
    productName: product.productName,
    unit: product.unit,
    price: product.price,
    wholesalePrice: product.wholesalePrice,
    salePrice: product.salePrice,
    retailPrice: product.retailPrice,
    totalStock: product.totalStock,
    serial: product.serial,
    itemType: product.itemType,
    variantText: product.variantText,
  };
}

export function mapSaleDocumentLineToRow(
  line: NonNullable<SaleDocumentResponse['lines']>[number],
): PosRowItem {
  const variantId = Number(line.bookVariantId);
  const quantity = Math.max(1, Math.floor(Number(line.quantity ?? 0)));
  const unitPrice = Math.max(0, round2(Number(line.unitPrice ?? 0)));
  const serial = String(line.barcodeSnapshot ?? '').trim() || `BV-${variantId}`;
  const productName =
    String(line.titleSnapshot ?? '').trim() || `Variant #${variantId}`;
  const priceTier =
    line.priceTier === 'wholesale' ||
    line.priceTier === 'sale' ||
    line.priceTier === 'retail' ||
    line.priceTier === 'manual'
      ? line.priceTier
      : 'manual';
  return {
    variantId,
    bookId: 0,
    code: serial,
    productName,
    unit: 'dona',
    price: unitPrice,
    wholesalePrice: unitPrice,
    salePrice: unitPrice,
    retailPrice: unitPrice,
    totalStock: quantity,
    serial,
    quantity,
    priceTier,
  };
}

export function distributeDiscountAcrossLines(
  rows: PosRowItem[],
  discountAmount: number,
): number[] {
  if (rows.length === 0) return [];
  const lineTotals = rows.map((row) => round2(row.price * row.quantity));
  const subtotal = round2(lineTotals.reduce((sum, value) => sum + value, 0));
  if (subtotal <= 0) return rows.map(() => 0);
  const target = round2(Math.max(0, Math.min(discountAmount, subtotal)));
  if (target <= 0) return rows.map(() => 0);
  const discounts = lineTotals.map((lineTotal, index) => {
    if (index === rows.length - 1) return 0;
    const proportional = round2((lineTotal / subtotal) * target);
    return Math.min(lineTotal, proportional);
  });
  discounts[rows.length - 1] = 0;
  let allocated = round2(discounts.reduce((sum, value) => sum + value, 0));
  let remaining = round2(target - allocated);
  if (remaining > 0) {
    for (let i = 0; i < rows.length && remaining > 0; i += 1) {
      const capacity = round2(lineTotals[i] - discounts[i]);
      if (capacity <= 0) continue;
      const add = Math.min(capacity, remaining);
      discounts[i] = round2(discounts[i] + add);
      allocated = round2(discounts.reduce((sum, value) => sum + value, 0));
      remaining = round2(target - allocated);
    }
  }
  return discounts.map((value, index) => Math.min(value, lineTotals[index]));
}
