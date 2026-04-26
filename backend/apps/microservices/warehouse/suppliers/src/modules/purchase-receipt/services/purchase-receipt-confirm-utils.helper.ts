import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { QueryRunner, Repository } from 'typeorm';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';

export function buildReceiptLotNumber(
  receivedAt: Date,
  bookVariantId: number,
): string {
  const year = receivedAt.getFullYear();
  const month = String(receivedAt.getMonth() + 1).padStart(2, '0');
  const day = String(receivedAt.getDate()).padStart(2, '0');
  const hour = String(receivedAt.getHours()).padStart(2, '0');
  const minute = String(receivedAt.getMinutes()).padStart(2, '0');
  const second = String(receivedAt.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}-${hour}${minute}${second}-${bookVariantId}`;
}

export async function assertActiveBookVariants(params: {
  repoQuery: (query: string, values?: unknown[]) => Promise<unknown>;
  ids: number[];
}): Promise<void> {
  const { repoQuery, ids } = params;
  const uniqueIds = [
    ...new Set(ids.map((value) => Number(value)).filter((value) => value > 0)),
  ];
  if (!uniqueIds.length) return;

  const placeholders = uniqueIds.map((_, index) => `$${index + 1}`).join(', ');
  const rows = (await repoQuery(
    `SELECT id FROM book_variant WHERE "isActive" = true AND id IN (${placeholders})`,
    uniqueIds,
  )) as Array<{ id: number | string }>;

  const found = new Set(rows.map((row) => Number(row.id)));
  const missing = uniqueIds.filter((value) => !found.has(value));
  if (!missing.length) return;

  throw new BadRequestException(
    `Quyidagi bookVariantId lar topilmadi yoki faol emas: ${missing.join(', ')}`,
  );
}

export async function findOneWithActiveLines(params: {
  repo: Repository<PurchaseReceipt>;
  lineRepo: Repository<PurchaseReceiptLine>;
  id: number;
}): Promise<PurchaseReceipt> {
  const { repo, lineRepo, id } = params;
  const doc = await repo.findOne({ where: { id, isActive: true } });
  if (!doc) {
    throw new NotFoundException('Kirim hujjati topilmadi');
  }
  doc.lines = await lineRepo.find({
    where: { purchaseReceiptId: id, isActive: true },
    order: { id: 'ASC' },
  });
  return doc;
}

export async function insertStockMovement(
  qr: QueryRunner,
  params: {
    userId: string;
    warehouseId: number;
    bookVariantId: number;
    direction: 'IN' | 'OUT';
    sourceType:
      | 'purchase_receipt'
      | 'inventory_document'
      | 'supplier_return'
      | 'sale'
      | 'sale_return'
      | 'manual';
    sourceId: number;
    sourceLineId?: number;
    stockLotId?: number;
    lotNumber?: string;
    quantity: number;
    unitCost?: number;
    currency?: 'UZS' | 'USD' | 'CARD';
    exchangeRate?: number;
    movedAt: Date;
    notes?: string;
    counterpartyType?: 'supplier' | 'customer' | 'employee' | 'branch';
    counterpartyId?: number;
  },
): Promise<void> {
  const quantity = Number(params.quantity ?? 0);
  if (!Number.isFinite(quantity) || quantity <= 0) return;

  const unitCost = Number(params.unitCost ?? 0);
  const exchangeRate = Number(params.exchangeRate ?? 1);
  const normalizedUnitCost =
    Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
  const normalizedExchangeRate =
    Number.isFinite(exchangeRate) && exchangeRate > 0 ? exchangeRate : 1;
  const amountInUzs = normalizedUnitCost * quantity * normalizedExchangeRate;

  await qr.query(
    `
    INSERT INTO stock_movement
      (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
       stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
       counterparty_type, counterparty_id, moved_at, notes,
       "isActive", "createdAt", "updatedAt", "createdBy")
    VALUES
      ($1, $2, $3, $4, $5, $6,
       $7, $8, $9, $10, $11, $12, $13,
       $14, $15, $16, $17,
       true, NOW(), NOW(), $18)
    `,
    [
      Number(params.warehouseId ?? 1) > 0 ? Number(params.warehouseId) : 1,
      params.bookVariantId,
      params.direction,
      params.sourceType,
      params.sourceId,
      params.sourceLineId ?? null,
      params.stockLotId ?? null,
      params.lotNumber ?? null,
      quantity.toFixed(3),
      normalizedUnitCost > 0 ? normalizedUnitCost.toFixed(2) : null,
      params.currency ?? 'UZS',
      normalizedExchangeRate.toFixed(4),
      amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
      params.counterpartyType ?? null,
      params.counterpartyId ?? null,
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
}
