import {
  ORDER_TYPE_OPTIONS,
  type EditableOrderLine,
} from '../types/online-order-details.types';

export function normalizeOrderType(value: string) {
  const normalized = value
    .trim()
    .toLocaleLowerCase('uz-UZ')
    .replace(/\s+/g, '-');
  return ORDER_TYPE_OPTIONS.includes(
    normalized as (typeof ORDER_TYPE_OPTIONS)[number],
  )
    ? normalized
    : '';
}

export function parseNumber(value: string): number {
  const parsed = Number(value.trim().replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function lineTotalFromEditable(line: EditableOrderLine): number {
  return parseNumber(line.quantity) * parseNumber(line.salePrice);
}

export function makeEmptyEditableRow(id: number): EditableOrderLine {
  return { id, productCode: '', productName: '', quantity: '', salePrice: '' };
}
