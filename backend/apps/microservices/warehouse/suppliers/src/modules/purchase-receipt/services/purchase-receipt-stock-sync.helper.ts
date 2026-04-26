import { BadRequestException, Logger } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import {
  buildReceiptLotNumber,
  syncStockLotOwnership,
} from './purchase-receipt-stock-movement.helper';
import { recreatePurchaseReceiptLotsAndMovements } from './purchase-receipt-stock-recreate.helper';

export async function syncEditedPurchaseReceiptStock(params: {
  dataSource: DataSource;
  purchaseReceiptId: number;
  userId: string;
  logger: Logger;
}): Promise<void> {
  const { dataSource, purchaseReceiptId, userId, logger } = params;
  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const doc = await qr.manager.getRepository(PurchaseReceipt).findOne({
      where: { id: purchaseReceiptId, isActive: true },
    });
    if (!doc) {
      await qr.commitTransaction();
      return;
    }

    const lines = await qr.manager.getRepository(PurchaseReceiptLine).find({
      where: { purchaseReceiptId, isActive: true },
      order: { id: 'ASC' },
    });
    if (lines.length === 0) {
      throw new BadRequestException("Hujjatda kamida bitta satr bo'lishi kerak");
    }

    const rate = doc.purchaseCurrency === 'USD' ? Number(doc.exchangeRate ?? 0) : 1;
    if (doc.purchaseCurrency === 'USD' && (!Number.isFinite(rate) || rate <= 0)) {
      throw new BadRequestException('USD kirim uchun exchangeRate > 0 bo‘lishi kerak');
    }
    const normalizedRate = Number.isFinite(rate) && rate > 0 ? rate : 1;

    type LotRow = { id: number | string; lotNumber: string | null };
    const existingLots = (await qr.query(
      `
      SELECT id, lot_number AS "lotNumber"
      FROM stock_lot
      WHERE purchase_receipt_id = $1
        AND "isActive" = true
      ORDER BY id ASC
      `,
      [purchaseReceiptId],
    )) as LotRow[];

    const lotMap: Array<{
      line: PurchaseReceiptLine;
      lotId: number;
      lotNumber: string;
      incomingUzs: number;
    }> = [];

    const minCount = Math.min(existingLots.length, lines.length);
    for (let idx = 0; idx < minCount; idx += 1) {
      const lot = existingLots[idx];
      const line = lines[idx];
      const lotId = Number(lot.id);
      const lotNumber =
        line.lotNumber?.trim() ||
        lot.lotNumber?.trim() ||
        buildReceiptLotNumber(doc.createdAt ?? new Date(), line.bookVariantId);

      const incomingUzs = Number((Number(line.incomingPrice) * normalizedRate).toFixed(2));
      const supplierUzs = Number((Number(line.supplierPrice) * normalizedRate).toFixed(2));
      const wholesaleUzs = Number((Number(line.wholesalePrice) * normalizedRate).toFixed(2));
      const saleUzs = Number((Number(line.salePrice) * normalizedRate).toFixed(2));
      const retailUzs = Number((Number(line.retailPrice) * normalizedRate).toFixed(2));

      await qr.query(
        `
        UPDATE stock_lot
        SET book_variant_id = $1,
            quantity = $2,
            cost_price = $3,
            supplier_price = $4,
            wholesale_price = $5,
            sale_price = $6,
            retail_price = $7,
            received_at = $8,
            supplier_id = $9,
            lot_number = $10,
            "updatedAt" = NOW(),
            "updatedBy" = $12
        WHERE id = $11
        `,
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
          lotNumber,
          lotId,
          userId,
        ],
      );

      await qr.query(
        `
        UPDATE purchase_receipt_line
        SET lot_number = $1, "updatedAt" = NOW(), "updatedBy" = $3
        WHERE id = $2
        `,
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

    await recreatePurchaseReceiptLotsAndMovements({
      qr,
      userId,
      doc,
      purchaseReceiptId,
      lines,
      minCount,
      existingLots,
      lotMap,
      logger,
    });

    await qr.commitTransaction();
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}
