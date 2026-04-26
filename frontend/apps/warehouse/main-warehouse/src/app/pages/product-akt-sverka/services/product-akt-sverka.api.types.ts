export type ProductKind = 'book' | 'product';

export type ProductTurnoverPriceType =
  | 'incoming'
  | 'wholesale'
  | 'retail'
  | 'price3';

export type ProductTurnoverCurrency = 'UZS' | 'USD';

export type ProductTurnoverRow = {
  bookVariantId: number;
  title: string;
  code: string | null;
  itemType: ProductKind;
  unitPrice: string;
  openingQty: string;
  openingSum: string;
  inQty: string;
  inSum: string;
  outQty: string;
  outSum: string;
  closingQty: string;
  closingSum: string;
};

export type ProductTurnoverTotals = {
  openingQty: string;
  openingSum: string;
  inQty: string;
  inSum: string;
  outQty: string;
  outSum: string;
  closingQty: string;
  closingSum: string;
};

export type ProductTurnoverReport = {
  report: 'product-turnover';
  warehouseId: number | null;
  dateFrom: string;
  dateTo: string;
  priceType: ProductTurnoverPriceType;
  currency: ProductTurnoverCurrency;
  exchangeRate: string;
  page: number;
  limit: number;
  total: number;
  totals: ProductTurnoverTotals;
  rows: ProductTurnoverRow[];
};

export type ProductAktSverkaListRow = {
  id: number;
  title: string;
  code: string;
  itemType: ProductKind;
  totalStock: number;
};

export type ProductAktSverkaMeta = {
  id: number;
  title: string;
  itemType: ProductKind;
};

export type ProductAktSverkaReportRow = {
  movedAt: string;
  operation: string;
  lotNumber: string | null;
  counterparty: string | null;
  qtyIn: string;
  qtyOut: string;
  sourceType: string;
  sourceId: number;
};

export type ProductAktSverkaReport = {
  report: 'product-akt-sverka';
  bookVariantId: number;
  warehouseId: number | null;
  dateFrom: string | null;
  dateTo: string | null;
  openingBalance: string;
  periodIn: string;
  periodOut: string;
  closingBalance: string;
  rows: ProductAktSverkaReportRow[];
};

export type ProductTurnoverParams = {
  warehouseId?: number;
  dateFrom?: string;
  dateTo?: string;
  priceType?: ProductTurnoverPriceType;
  currency?: ProductTurnoverCurrency;
  q?: string;
  itemType?: ProductKind | 'all';
  page?: number;
  limit?: number;
};

export type ProductAktSverkaReportParams = {
  bookVariantId: number;
  dateFrom?: string;
  dateTo?: string;
  warehouseId?: number;
};
