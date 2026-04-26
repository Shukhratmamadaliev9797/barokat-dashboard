import { apiBase } from '../../books/services/inventory-data.shared';
import type { BookItem, VariantItem } from '../../books/services/inventory-data.types';
import { extractPayloadRows, normalizeItemType, toNumber } from './product-akt-sverka.api.helpers';
import type {
  ProductAktSverkaMeta,
  ProductAktSverkaReport,
  ProductAktSverkaReportParams,
  ProductAktSverkaReportRow,
} from './product-akt-sverka.api.types';

export async function fetchProductAktSverkaMeta(
  bookVariantId: number,
): Promise<ProductAktSverkaMeta | null> {
  const response = await fetch(`${apiBase()}/book-variants/${bookVariantId}`, {
    credentials: 'include',
  }).catch(() => null);
  if (!response?.ok) return null;

  const variant = (await response.json().catch(() => null)) as VariantItem | null;
  if (!variant) return null;

  const bookResponse = await fetch(`${apiBase()}/books/${toNumber(variant.bookId)}`, {
    credentials: 'include',
  }).catch(() => null);

  const bookPayload = bookResponse?.ok
    ? ((await bookResponse.json().catch(() => null)) as BookItem | null)
    : null;

  return {
    id: toNumber(variant.id),
    title: String(bookPayload?.title ?? '').trim() || `Variant #${toNumber(variant.id)}`,
    itemType: normalizeItemType(bookPayload?.itemType),
  };
}

export async function fetchProductAktSverkaReport(
  params: ProductAktSverkaReportParams,
): Promise<ProductAktSverkaReport | null> {
  const query = new URLSearchParams();
  query.set('bookVariantId', String(params.bookVariantId));
  if (params.dateFrom) query.set('dateFrom', params.dateFrom);
  if (params.dateTo) query.set('dateTo', params.dateTo);
  if (params.warehouseId) query.set('warehouseId', String(params.warehouseId));

  const response = await fetch(
    `${apiBase()}/reports/product-akt-sverka?${query.toString()}`,
    { credentials: 'include' },
  ).catch(() => null);
  if (!response?.ok) return null;

  const payload = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  if (!payload) return null;

  const rawRows = extractPayloadRows<Record<string, unknown>>(payload.rows);
  const rows: ProductAktSverkaReportRow[] = rawRows.map((row) => ({
    movedAt: String(row.movedAt ?? ''),
    operation: String(row.operation ?? 'Operatsiya'),
    lotNumber: row.lotNumber ? String(row.lotNumber) : null,
    counterparty: row.counterparty ? String(row.counterparty) : null,
    qtyIn: String(row.qtyIn ?? '0.000'),
    qtyOut: String(row.qtyOut ?? '0.000'),
    sourceType: String(row.sourceType ?? ''),
    sourceId: toNumber(row.sourceId),
  }));

  return {
    report: 'product-akt-sverka',
    bookVariantId: toNumber(payload.bookVariantId),
    warehouseId: payload.warehouseId == null ? null : toNumber(payload.warehouseId),
    dateFrom: payload.dateFrom ? String(payload.dateFrom) : null,
    dateTo: payload.dateTo ? String(payload.dateTo) : null,
    openingBalance: String(payload.openingBalance ?? '0.000'),
    periodIn: String(payload.periodIn ?? '0.000'),
    periodOut: String(payload.periodOut ?? '0.000'),
    closingBalance: String(payload.closingBalance ?? '0.000'),
    rows,
  };
}
