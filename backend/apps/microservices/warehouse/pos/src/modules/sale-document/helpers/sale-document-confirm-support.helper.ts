import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import type { SaleDocument } from '../entities/sale-document.entity';
import {
  fixed2,
  insertInventoryMovement,
  normalizeInventoryBatchUnitCost,
  round2,
  toInt,
  type InventoryBatchFifoRow,
} from './sale-document-posting-support.helper';

export async function consumeReservedAndFifoForLine(params: {
  qr: QueryRunner;
  doc: SaleDocument;
  line: SaleDocumentLine;
  userId: string;
  now: Date;
}): Promise<SaleDocumentLine> {
  const { qr, doc, line, userId, now } = params;
  const reservedRows = (await qr.query(
    `
        SELECT
          COALESCE(SUM(im.quantity), 0) AS qty,
          COALESCE(SUM(im.amount_in_uzs), 0) AS cost
        FROM inventory_movement im
        WHERE im.source_type = 'sale'
          AND im.source_id = $1
          AND im.source_line_id = $2
          AND im.direction = 'OUT'
          AND COALESCE(im.notes, '') LIKE '[ARCHIVE_RESERVE]%'
        `,
    [doc.id, line.id],
  )) as Array<{ qty: string | number; cost: string | number }>;

  const reservedFromMovement = toInt(reservedRows[0]?.qty ?? 0);
  const reservedQuantity = Math.max(
    0,
    Math.min(line.quantity, toInt(line.reservedQuantity)),
  );
  if (reservedFromMovement < reservedQuantity) {
    throw new BadRequestException(
      `Line ${line.id} reserve mismatch. Expected ${reservedQuantity}, found ${reservedFromMovement}`,
    );
  }

  let remaining = Number(line.quantity) - reservedQuantity;
  let lineCostUzs = round2(Number(reservedRows[0]?.cost ?? 0));
  const fifoBatches = (await qr.query(
    `
        SELECT
          ib.id,
          ib.quantity,
          ib.cost_price AS "costPrice"
        FROM stock_lot ib
        WHERE ib.book_variant_id = $1
          AND ib."isActive" = true
          AND COALESCE(ib.quantity, 0) > 0
        ORDER BY ib.received_at ASC, ib.id ASC
        FOR UPDATE
        `,
    [line.bookVariantId],
  )) as InventoryBatchFifoRow[];

  for (const batch of fifoBatches) {
    if (remaining <= 0) {
      break;
    }

    const batchId = toInt(batch.id);
    const batchQty = toInt(batch.quantity);
    if (batchQty <= 0) {
      continue;
    }

    const takeQty = Math.min(batchQty, remaining);
    const unitCostUzs = normalizeInventoryBatchUnitCost(batch);
    const amountInUzs = round2(unitCostUzs * takeQty);
    const nextBatchQty = batchQty - takeQty;

    await qr.query(
      `
          UPDATE stock_lot
          SET quantity = $1,
              "updatedAt" = NOW(),
              "updatedBy" = $2
          WHERE id = $3
          `,
      [nextBatchQty, userId, batchId],
    );

    await insertInventoryMovement(qr, {
      userId,
      bookVariantId: line.bookVariantId,
      direction: 'OUT',
      sourceType: 'sale',
      sourceId: doc.id,
      sourceLineId: line.id,
      batchId,
      quantity: takeQty,
      unitCost: unitCostUzs,
      currency: 'UZS',
      exchangeRate: 1,
      amountInUzs,
      movedAt: now,
      notes: `Savdo #${doc.documentNumber} FIFO chiqim`,
    });

    lineCostUzs = round2(lineCostUzs + amountInUzs);
    remaining -= takeQty;
  }

  if (remaining > 0) {
    throw new BadRequestException(
      `Variant ${line.bookVariantId} uchun qoldiq yetarli emas (yetishmayapti: ${remaining})`,
    );
  }

  const avgCost = round2(lineCostUzs / Math.max(1, Number(line.quantity)));
  const profitAmount = round2(Number(line.lineTotal) - lineCostUzs);
  line.costPriceFifo = fixed2(avgCost);
  line.profitAmount = fixed2(profitAmount);
  return line;
}

export async function upsertSaleNetProfitSnapshot(params: {
  qr: QueryRunner;
  doc: SaleDocument;
  line: SaleDocumentLine;
  now: Date;
}): Promise<void> {
  const { qr, doc, line, now } = params;
  await qr.query(
    `
        INSERT INTO sale_net_profit_snapshot (
          sale_date,
          product_name,
          sale_document_id,
          sale_document_line_id,
          warehouse_id,
          quantity,
          supplier_unit_price,
          sale_unit_price,
          profit_amount,
          source_system,
          is_active,
          updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, 'warehouse_pos', true, NOW()
        )
        ON CONFLICT (sale_document_line_id)
        DO UPDATE SET
          sale_date = EXCLUDED.sale_date,
          product_name = EXCLUDED.product_name,
          sale_document_id = EXCLUDED.sale_document_id,
          warehouse_id = EXCLUDED.warehouse_id,
          quantity = EXCLUDED.quantity,
          supplier_unit_price = EXCLUDED.supplier_unit_price,
          sale_unit_price = EXCLUDED.sale_unit_price,
          profit_amount = EXCLUDED.profit_amount,
          source_system = EXCLUDED.source_system,
          is_active = true,
          updated_at = NOW()
        `,
    [
      now.toISOString(),
      line.titleSnapshot ?? null,
      doc.id,
      line.id,
      doc.warehouseId ?? null,
      Number(line.quantity ?? 0),
      Number(line.costPriceFifo ?? 0),
      Number(line.unitPrice ?? 0),
      Number(line.profitAmount ?? 0),
    ],
  );
}
