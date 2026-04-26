import { apiBase } from '../../books/services/inventory-data.shared';
import { extractPayloadRows, normalizeItemType, toNumber } from './product-akt-sverka.api.helpers';
import type {
  ProductTurnoverParams,
  ProductTurnoverReport,
  ProductTurnoverRow,
  ProductTurnoverTotals,
} from './product-akt-sverka.api.types';

function defaultTotals(): ProductTurnoverTotals {
  return {
    openingQty: '0.000',
    openingSum: '0.00',
    inQty: '0.000',
    inSum: '0.00',
    outQty: '0.000',
    outSum: '0.00',
    closingQty: '0.000',
    closingSum: '0.00',
  };
}

export async function fetchProductTurnoverReport(
  params: ProductTurnoverParams,
): Promise<ProductTurnoverReport | null> {
  const query = new URLSearchParams();
  if (params.warehouseId) query.set('warehouseId', String(params.warehouseId));
  if (params.dateFrom) query.set('dateFrom', params.dateFrom);
  if (params.dateTo) query.set('dateTo', params.dateTo);
  if (params.priceType) query.set('priceType', params.priceType);
  if (params.currency) query.set('currency', params.currency);
  if (params.q?.trim()) query.set('q', params.q.trim());
  if (params.itemType && params.itemType !== 'all') query.set('itemType', params.itemType);
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));

  const response = await fetch(
    `${apiBase()}/reports/product-turnover?${query.toString()}`,
    { credentials: 'include' },
  ).catch(() => null);
  if (!response?.ok) return null;

  const payload = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  if (!payload) return null;

  const rawRows = extractPayloadRows<Record<string, unknown>>(payload.rows);
  const rows: ProductTurnoverRow[] = rawRows.map((row) => ({
    bookVariantId: toNumber(row.bookVariantId),
    title: String(row.title ?? '').trim() || `Variant #${toNumber(row.bookVariantId)}`,
    code: row.code ? String(row.code) : null,
    itemType: normalizeItemType(row.itemType),
    unitPrice: String(row.unitPrice ?? '0.00'),
    openingQty: String(row.openingQty ?? '0.000'),
    openingSum: String(row.openingSum ?? '0.00'),
    inQty: String(row.inQty ?? '0.000'),
    inSum: String(row.inSum ?? '0.00'),
    outQty: String(row.outQty ?? '0.000'),
    outSum: String(row.outSum ?? '0.00'),
    closingQty: String(row.closingQty ?? '0.000'),
    closingSum: String(row.closingSum ?? '0.00'),
  }));

  const totalsRaw = (payload.totals ?? {}) as Record<string, unknown>;
  const totals = defaultTotals();
  totals.openingQty = String(totalsRaw.openingQty ?? totals.openingQty);
  totals.openingSum = String(totalsRaw.openingSum ?? totals.openingSum);
  totals.inQty = String(totalsRaw.inQty ?? totals.inQty);
  totals.inSum = String(totalsRaw.inSum ?? totals.inSum);
  totals.outQty = String(totalsRaw.outQty ?? totals.outQty);
  totals.outSum = String(totalsRaw.outSum ?? totals.outSum);
  totals.closingQty = String(totalsRaw.closingQty ?? totals.closingQty);
  totals.closingSum = String(totalsRaw.closingSum ?? totals.closingSum);

  return {
    report: 'product-turnover',
    warehouseId: payload.warehouseId == null ? null : toNumber(payload.warehouseId),
    dateFrom: String(payload.dateFrom ?? ''),
    dateTo: String(payload.dateTo ?? ''),
    priceType: String(payload.priceType ?? 'incoming') as ProductTurnoverReport['priceType'],
    currency: String(payload.currency ?? 'UZS') as ProductTurnoverReport['currency'],
    exchangeRate: String(payload.exchangeRate ?? '1.0000'),
    page: toNumber(payload.page ?? 1),
    limit: toNumber(payload.limit ?? 200),
    total: toNumber(payload.total ?? rows.length),
    totals,
    rows,
  };
}
