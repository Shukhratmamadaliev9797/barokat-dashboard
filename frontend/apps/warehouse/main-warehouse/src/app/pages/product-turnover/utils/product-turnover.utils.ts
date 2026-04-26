import type { ProductTurnoverTotals } from '../../product-akt-sverka/services/product-akt-sverka.api';

export function defaultDateRange(): { from: string; to: string } {
  const now = new Date();
  const fromDate = new Date(now);
  fromDate.setDate(now.getDate() - 6);

  const fromYear = fromDate.getFullYear();
  const fromMonth = String(fromDate.getMonth() + 1).padStart(2, '0');
  const fromDay = String(fromDate.getDate()).padStart(2, '0');

  const toYear = now.getFullYear();
  const toMonth = String(now.getMonth() + 1).padStart(2, '0');
  const toDay = String(now.getDate()).padStart(2, '0');

  return {
    from: `${fromYear}-${fromMonth}-${fromDay}`,
    to: `${toYear}-${toMonth}-${toDay}`,
  };
}

export function toNumber(value: string | number): number {
  const normalized = Number(value ?? 0);
  return Number.isFinite(normalized) ? normalized : 0;
}

export function formatQty(value: string | number): string {
  const normalized = toNumber(value);
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  }).format(normalized);
}

export function formatMoney(value: string | number): string {
  const normalized = toNumber(value);
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(normalized);
}

export const emptyTotals: ProductTurnoverTotals = {
  openingQty: '0.000',
  openingSum: '0.00',
  inQty: '0.000',
  inSum: '0.00',
  outQty: '0.000',
  outSum: '0.00',
  closingQty: '0.000',
  closingSum: '0.00',
};
