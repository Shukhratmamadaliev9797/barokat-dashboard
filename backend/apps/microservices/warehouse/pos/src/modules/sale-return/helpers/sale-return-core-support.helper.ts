import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { SalePartyType } from '../../sale-document/helpers/sale-document.enums';
import type { SaleReturnDocument } from '../entities/sale-return-document.entity';
export type LinkedSaleHeaderRow = {
  id: number | string;
  status: string;
  partyType: SalePartyType;
  partyId: number | string | null;
  warehouseId: number | string | null;
  currency: 'UZS' | 'USD';
  exchangeRate: number | string;
  documentNumber: string;
};
export type LinkedSaleLineRow = {
  id: number | string;
  bookVariantId: number | string;
  quantity: number | string;
  returnedQuantity: number | string;
  unitPrice: number | string;
  lineTotal: number | string;
  costPriceFifo: number | string | null;
};
export function normalizeSaleReturnDateRange(
  dateFrom?: string,
  dateTo?: string,
): [Date | undefined, Date | undefined] {
  let fromDate = parseYmdBoundary(dateFrom, 'start');
  let toDate = parseYmdBoundary(dateTo, 'end');
  if (fromDate && toDate && fromDate > toDate) {
    const tmp = fromDate;
    fromDate = toDate;
    toDate = tmp;
  }
  return [fromDate, toDate];
}
export function round2(value: number): number {
  return Number(value.toFixed(2));
}
export function round4(value: number): number {
  return Number(value.toFixed(4));
}
export function fixed2(value: number): string {
  return round2(value).toFixed(2);
}
export function fixed4(value: number): string {
  return round4(value).toFixed(4);
}
export function toInt(value: unknown): number {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return 0;
  return Math.trunc(n);
}
export function toMoney(value: unknown): number {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return 0;
  return round2(n);
}
export function toPositiveOrDefault(value: unknown, fallback: number): number {
  const n = Number(value ?? fallback);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return round4(n);
}
export function resolveEffectivePartyForReturn(
  doc: SaleReturnDocument,
  linkedSale: LinkedSaleHeaderRow | null,
): { partyType: SalePartyType; partyId: number | null } {
  if (doc.partyType !== 'none') {
    return { partyType: doc.partyType, partyId: doc.partyId ?? null };
  }
  if (linkedSale && linkedSale.partyType !== 'none') {
    return {
      partyType: linkedSale.partyType,
      partyId: linkedSale.partyId == null ? null : toInt(linkedSale.partyId),
    };
  }
  return { partyType: 'none', partyId: null };
}
export async function insertInventoryMovement(
  qr: QueryRunner,
  params: {
    userId: string;
    bookVariantId: number;
    direction: 'IN' | 'OUT' | 'RETURN_IN' | 'ADJUSTMENT';
    sourceType: 'purchase_receipt' | 'sale' | 'sale_return' | 'manual';
    sourceId: number;
    sourceLineId?: number;
    batchId?: number | null;
    quantity: number;
    unitCost?: number;
    currency: 'UZS' | 'USD';
    exchangeRate?: number;
    amountInUzs?: number;
    movedAt: Date;
    notes?: string;
  },
): Promise<void> {
  const normalizedQuantity = Number(params.quantity ?? 0);
  const normalizedUnitCost =
    params.unitCost == null ? null : Number(params.unitCost);
  const normalizedAmountInUzs =
    params.amountInUzs == null
      ? normalizedUnitCost != null
        ? round2(normalizedUnitCost * normalizedQuantity)
        : null
      : Number(params.amountInUzs);
  const stockDirection = params.direction === 'OUT' ? 'OUT' : 'IN';
  await qr.query(
    `     INSERT INTO inventory_movement       (book_variant_id, direction, source_type, source_id, source_line_id, batch_id,        quantity, unit_cost, currency, exchange_rate, amount_in_uzs, moved_at, notes,        "isActive", "createdAt", "updatedAt", "createdBy")     VALUES       ($1, $2, $3, $4, $5, $6,        $7, $8, $9, $10, $11, $12, $13,        true, NOW(), NOW(), $14)     `,
    [
      params.bookVariantId,
      params.direction,
      params.sourceType,
      params.sourceId,
      params.sourceLineId ?? null,
      params.batchId ?? null,
      normalizedQuantity,
      params.unitCost == null ? null : fixed2(params.unitCost),
      params.currency,
      fixed4(round4(params.exchangeRate ?? 1)),
      params.amountInUzs == null ? null : fixed2(params.amountInUzs),
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
  const stockLotMeta = params.batchId
    ? ((await qr.query(
        `         SELECT           sl.lot_number AS "lotNumber",           COALESCE((             SELECT owner_id             FROM stock_lot_ownership             WHERE stock_lot_id = sl.id               AND owner_type = 'warehouse'               AND "isActive" = true             ORDER BY id DESC             LIMIT 1           ), 1) AS "warehouseId"         FROM stock_lot sl         WHERE sl.id = $1         LIMIT 1         `,
        [params.batchId],
      )) as Array<{ lotNumber: string | null; warehouseId: number | string }>)
    : [];
  const warehouseId = Number(stockLotMeta[0]?.warehouseId ?? 1);
  const lotNumber = stockLotMeta[0]?.lotNumber ?? null;
  await qr.query(
    `     INSERT INTO stock_movement       (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,        stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,        moved_at, notes, "isActive", "createdAt", "updatedAt", "createdBy")     VALUES       ($1, $2, $3, $4, $5, $6,        $7, $8, $9, $10, $11, $12, $13,        $14, $15, true, NOW(), NOW(), $16)     `,
    [
      warehouseId > 0 ? warehouseId : 1,
      params.bookVariantId,
      stockDirection,
      params.sourceType,
      params.sourceId,
      params.sourceLineId ?? null,
      params.batchId ?? null,
      lotNumber,
      normalizedQuantity.toFixed(3),
      normalizedUnitCost == null ? null : fixed2(normalizedUnitCost),
      params.currency,
      fixed4(round4(params.exchangeRate ?? 1)),
      normalizedAmountInUzs == null ? null : fixed2(normalizedAmountInUzs),
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
}
function parseYmdBoundary(
  input: string | undefined,
  boundary: 'start' | 'end',
): Date | undefined {
  if (!input || !/^\d{4}-\d{2}-\d{2}$/.test(input)) return undefined;
  const [y, m, d] = input.split('-').map(Number);
  if (boundary === 'start') return new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
  return new Date(Date.UTC(y, m - 1, d, 23, 59, 59, 999));
}
export function assertPositivePartyId(partyId: number): void {
  if (!partyId || !Number.isInteger(partyId) || partyId <= 0) {
    throw new BadRequestException('partyId musbat integer bo‘lishi shart');
  }
}
