export type BalanceRow = {
  balance: string | number;
  periodIn: string | number;
  periodOut: string | number;
};

export type ProductAktSverkaRow = {
  movedAt: Date;
  operation: string;
  lotNumber: string | null;
  counterparty: string | null;
  qtyIn: string | number;
  qtyOut: string | number;
  sourceType: string;
  sourceId: string | number;
};

export type SalesRegisterCountRow = { total: string };

export type SalesRegisterRow = {
  id: string;
  documentNumber: string;
  productName: string | null;
  status: string;
  saleType: string;
  warehouseId: string | null;
  currency: string;
  subtotal: string;
  incomingTotal?: string;
  discountTotal: string;
  taxTotal: string;
  grandTotal: string;
  saleTotal?: string;
  profitTotal?: string;
  paidTotal: string;
  debtTotal: string;
  itemsCount: string;
  confirmedAt: Date | null;
  createdAt: Date;
};

export type ProductTurnoverCountRow = { total: string | number };

export type ProductTurnoverTotalsRow = {
  openingQty: string | number;
  openingSum: string | number;
  inQty: string | number;
  inSum: string | number;
  outQty: string | number;
  outSum: string | number;
  closingQty: string | number;
  closingSum: string | number;
};

export type ProductTurnoverDataRow = {
  bookVariantId: string | number;
  title: string | null;
  code: string | null;
  itemType: string | null;
  unitPrice: string | number;
  openingQty: string | number;
  openingSum: string | number;
  inQty: string | number;
  inSum: string | number;
  outQty: string | number;
  outSum: string | number;
  closingQty: string | number;
  closingSum: string | number;
};

export function buildProductTurnoverFilters(input: {
  itemType?: 'book' | 'product';
  q?: string;
  baseValues: Array<string | number | Date>;
}): { where: string; values: Array<string | number | Date> } {
  const values = [...input.baseValues];
  const filters: string[] = [
    `(ABS(vb.opening_qty) > 0 OR ABS(vb.period_in_qty) > 0 OR ABS(vb.period_out_qty) > 0 OR ABS(vb.closing_qty) > 0)`,
  ];

  if (input.itemType) {
    values.push(input.itemType);
    filters.push(`vb.item_type = $${values.length}`);
  }

  const search = String(input.q ?? '').trim();
  if (search) {
    values.push(`%${search}%`);
    const idx = values.length;
    filters.push(
      `(vb.title ILIKE $${idx} OR COALESCE(vb.code, '') ILIKE $${idx})`,
    );
  }

  return { where: filters.join(' AND '), values };
}

export function resolveTurnoverDateRange(
  dateFrom?: string,
  dateTo?: string,
): [Date, Date] {
  const [normalizedFrom, normalizedTo] = normalizeDateRange(dateFrom, dateTo);
  const today = new Date();
  const defaultFrom = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1, 0, 0, 0, 0),
  );
  const defaultTo = new Date(
    Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate(),
      23,
      59,
      59,
      999,
    ),
  );
  return [normalizedFrom ?? defaultFrom, normalizedTo ?? defaultTo];
}

export function normalizeDateRange(
  dateFrom?: string,
  dateTo?: string,
): [Date | undefined, Date | undefined] {
  const fromDate = parseDateBoundary(dateFrom, 'start');
  const toDate = parseDateBoundary(dateTo, 'end');
  if (!fromDate || !toDate) return [fromDate, toDate];
  return fromDate <= toDate ? [fromDate, toDate] : [toDate, fromDate];
}

function parseDateBoundary(
  input: string | undefined,
  edge: 'start' | 'end',
): Date | undefined {
  if (!input || !/^\d{4}-\d{2}-\d{2}$/.test(input)) return undefined;
  const [year, month, day] = input.split('-').map(Number);
  if (edge === 'start')
    return new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0));
  return new Date(Date.UTC(year, month - 1, day, 23, 59, 59, 999));
}

export function formatYmd(value: Date): string {
  return value.toISOString().slice(0, 10);
}

export function fixed2(value: number): string {
  const rounded = Number.isFinite(value) ? value : 0;
  return rounded.toFixed(2);
}

export function fixed3(value: number): string {
  const rounded = Number.isFinite(value) ? value : 0;
  return rounded.toFixed(3);
}

export function fixed4(value: number): string {
  const rounded = Number.isFinite(value) ? value : 1;
  return rounded.toFixed(4);
}
