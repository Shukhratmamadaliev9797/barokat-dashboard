import type { CSSProperties } from 'react';
import type { ReturnLine, SupplierReturnPagePaths } from '../types';

export const EMPTY_LINE = (id: number): ReturnLine => ({
  id,
  product: '',
  unit: 'dona',
  stock: 0,
  batch: '',
  packCount: '',
  qty: '',
  price: '',
});

export function toNumber(value: string) {
  const parsed = Number(String(value).replace(',', '.').replace(/\s/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function toWholeNumberString(value: unknown) {
  const parsed = Number(
    String(value ?? '')
      .replace(',', '.')
      .replace(/\s/g, ''),
  );
  if (!Number.isFinite(parsed)) return '';
  const rounded = Math.round(Math.max(0, parsed));
  return String(rounded);
}

export function formatPrice(value: number) {
  return value.toLocaleString('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatRoundedNumber(value: number) {
  const amount = Number(value ?? 0);
  if (!Number.isFinite(amount)) return '0';
  return Math.round(amount).toLocaleString('uz-UZ');
}

export function formatUnitLabel(unit: string) {
  const normalized = String(unit ?? '')
    .trim()
    .toLowerCase();
  if (!normalized) return '';
  if (normalized === 'shtuk') return 'dona';
  if (normalized === 'upakovka') return 'qadoq';
  return normalized;
}

export function resolveSupplierReturnPaths(pathname: string): SupplierReturnPagePaths {
  const suppliersPath = pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const returnsPath = pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers/returns'
    : '/suppliers/returns';
  return { suppliersPath, returnsPath };
}

export function mapPaymentTypeFromApi(value: string): "So'm" | 'Dollar' | 'Karta' {
  if (value === 'DOLLAR') return 'Dollar';
  if (value === 'KARTA') return 'Karta';
  return "So'm";
}

export function mapPaymentTypeToApi(value: string): 'SOM' | 'DOLLAR' | 'KARTA' {
  if (value === 'Dollar') return 'DOLLAR';
  if (value === 'Karta') return 'KARTA';
  return 'SOM';
}

export const supplierReturnTableStyles: Record<string, CSSProperties> = {
  headerRow: {
    backgroundColor: 'var(--inventory-table-head-bg)',
    color: 'var(--color-title)',
  },
  headerCell: {
    borderColor: 'var(--color-slate-border)',
    borderRightWidth: '1px',
    borderRightStyle: 'solid',
    fontSize: '12px',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  footer: {
    borderTop: '1px solid var(--color-slate-border)',
    backgroundColor: 'var(--inventory-table-foot-bg)',
  },
  bodyCell: { borderRight: '1px solid var(--color-slate-border)' },
  bodyCellLast: { borderRight: 0 },
  inlineEditor: {
    color: 'var(--color-title)',
    backgroundColor: 'transparent',
    border: 'none',
  },
};
