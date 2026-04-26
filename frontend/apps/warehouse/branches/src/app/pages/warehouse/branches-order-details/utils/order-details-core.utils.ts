import type { BranchItem } from '../../../../services/branches.api';
import { ORDER_TYPE_OPTIONS } from '../constants';
import type { EditableOrderLine } from '../types';

export function normalizeOrderType(value: string) {
  const normalized = value.trim().toLocaleLowerCase('uz-UZ');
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

export function toDateTimeLocal(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (num: number) => String(num).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value.trim().replace(',', '.'));
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}

export function buildBranchAddress(branch: BranchItem | null) {
  if (!branch) return '-';
  const parts = [branch.addressLine1, branch.city, branch.region]
    .map((item) => (item ?? '').trim())
    .filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : '-';
}

export function normalizeRequestNumber(
  requestNumber: string | undefined,
  fallbackId: number,
) {
  if (!requestNumber?.trim()) {
    return `BRR-${String(Math.max(1, Number(fallbackId) || 1)).padStart(5, '0')}`;
  }
  return requestNumber.trim();
}

export function lineTotalFromEditable(line: EditableOrderLine): number {
  return parseNumber(line.quantity) * parseNumber(line.salePrice);
}

export function makeEmptyEditableRow(id: number): EditableOrderLine {
  return {
    id,
    productCode: '',
    productName: '',
    quantity: '',
    salePrice: '',
    sourceStock: '',
  };
}
