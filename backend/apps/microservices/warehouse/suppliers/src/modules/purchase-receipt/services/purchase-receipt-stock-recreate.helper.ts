import { Logger } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import {
  buildReceiptLotNumber,
  insertStockMovement,
  syncStockLotOwnership,
} from './purchase-receipt-stock-movement.helper';
import { recreatePurchaseReceiptLedgerAfterStockSync } from './purchase-receipt-stock-ledger-recreate.helper';

export type RecreatePurchaseReceiptStockParams = {
  qr: ReturnType<DataSource['createQueryRunner']>;
  userId: string;
  doc: PurchaseReceipt;
  purchaseReceiptId: number;
  lines: PurchaseReceiptLine[];
  minCount: number;
  existingLots: Array<{ id: number | string }>;
  lotMap: Array<{
    line: PurchaseReceiptLine;
    lotId: number;
    lotNumber: string;
    incomingUzs: number;
  }>;
  logger: Logger;
};

export async function recreatePurchaseReceiptLotsAndMovements(
  params: RecreatePurchaseReceiptStockParams,
): Promise<void> {
  const {
    qr,
    userId,
    doc,
    purchaseReceiptId,
    lines,
    minCount,
    existingLots,
    lotMap,
    logger,
  } = params;
  const normalizedRate =
    Number(doc.purchaseCurrency === 'USD' ? doc.exchangeRate : 1) || 1;

  for (let idx = minCount; idx < lines.length; idx += 1) {
    const line = lines[idx];
    const lotNumber =
      line.lotNumber?.trim() ||
      buildReceiptLotNumber(doc.createdAt ?? new Date(), line.bookVariantId);
    const incomingUzs = Number(
      (Number(line.incomingPrice) * normalizedRate).toFixed(2),
    );
    const supplierUzs = Number(
      (Number(line.supplierPrice) * normalizedRate).toFixed(2),
    );
    const wholesaleUzs = Number(
      (Number(line.wholesalePrice) * normalizedRate).toFixed(2),
    );
    const saleUzs = Number((Number(line.salePrice) * normalizedRate).toFixed(2));
    const retailUzs = Number(
      (Number(line.retailPrice) * normalizedRate).toFixed(2),
    );

    const insertedLots = (await qr.query(
      `INSERT INTO stock_lot
        (book_variant_id, quantity, cost_price, supplier_price, wholesale_price,
         sale_price, retail_price, received_at, supplier_id,
         purchase_receipt_id, lot_number,
         "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true, NOW(), NOW(), $12)
       RETURNING id`,
      [
        line.bookVariantId,
        line.quantity,
        incomingUzs.toFixed(2),
        supplierUzs.toFixed(2),
        wholesaleUzs.toFixed(2),
        saleUzs.toFixed(2),
        retailUzs.toFixed(2),
        doc.createdAt ?? new Date(),
        doc.supplierId ?? null,
        purchaseReceiptId,
        lotNumber,
        userId,
      ],
    )) as Array<{ id: number | string }>;
    const lotId = Number(insertedLots[0]?.id ?? 0);
    if (lotId <= 0) continue;

    await qr.query(
      `UPDATE purchase_receipt_line
       SET lot_number = $1, "updatedAt" = NOW(), "updatedBy" = $3
       WHERE id = $2`,
      [lotNumber, line.id, userId],
    );
    await syncStockLotOwnership({
      qr,
      stockLotId: lotId,
      warehouseId: Number(doc.warehouseId ?? 1),
      userId,
    });
    lotMap.push({ line, lotId, lotNumber, incomingUzs });
  }

  await qr.query(
    `DELETE FROM stock_movement
     WHERE source_type = 'purchase_receipt'
       AND source_id = $1`,
    [purchaseReceiptId],
  );
  const staleLotIds = existingLots.slice(lines.length).map((lot) => Number(lot.id));
  if (staleLotIds.length > 0) {
    await qr.query(
      'DELETE FROM stock_lot_ownership WHERE stock_lot_id = ANY($1::int[])',
      [staleLotIds],
    );
    await qr.query('DELETE FROM stock_lot WHERE id = ANY($1::int[])', [
      staleLotIds,
    ]);
  }

  for (const item of lotMap) {
    await insertStockMovement(qr, {
      userId,
      warehouseId: Number(doc.warehouseId ?? 1),
      bookVariantId: Number(item.line.bookVariantId),
      sourceId: purchaseReceiptId,
      sourceLineId: Number(item.line.id),
      stockLotId: item.lotId,
      lotNumber: item.lotNumber,
      quantity: Number(item.line.quantity),
      unitCost: item.incomingUzs,
      movedAt: doc.createdAt ?? new Date(),
      notes: `Tovar kirimi #${doc.documentNumber} tahrirlandi`,
      counterpartyType: doc.supplierId ? 'supplier' : undefined,
      counterpartyId: doc.supplierId ?? undefined,
    });
  }

  await qr.query(
    `DELETE FROM financial_transaction
     WHERE reference_id = $1
       AND reference_type IN ('purchase_receipt', 'kirim_document')`,
    [purchaseReceiptId],
  );

  await recreatePurchaseReceiptLedgerAfterStockSync({
    qr,
    userId,
    doc,
    purchaseReceiptId,
    lines,
    logger,
  });
}
