import { BadRequestException, Logger, NotFoundException } from '@nestjs/common';
import type { DataSource, Repository } from 'typeorm';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import {
  reversePurchaseReceiptLedgerEntriesIfAvailable,
} from '../helpers/purchase-receipt-ledger.helper';
import { insertStockMovement } from './purchase-receipt-confirm-utils.helper';

export async function cancelPurchaseReceiptDoc(params: {
  dataSource: DataSource;
  repo: Repository<PurchaseReceipt>;
  id: number;
  userId: string;
  logger: Logger;
}): Promise<void> {
  const { dataSource, repo, id, userId, logger } = params;
  const doc = await repo.findOne({ where: { id, isActive: true } });
  if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
  if (doc.status === 'cancelled') {
    throw new BadRequestException('Hujjat allaqachon bekor qilingan');
  }
  if (doc.status !== 'confirmed') {
    throw new BadRequestException('Faqat tasdiqlangan hujjatni bekor qilish mumkin');
  }

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const now = new Date();
    const lots = (await qr.query(
      `SELECT id, book_variant_id AS "bookVariantId", quantity, cost_price AS "costPrice", lot_number AS "lotNumber"
       FROM stock_lot
       WHERE purchase_receipt_id = $1
         AND "isActive" = true`,
      [id],
    )) as Array<{
      id: number | string;
      bookVariantId: number | string;
      quantity: number | string;
      costPrice: number | string;
      lotNumber: string | null;
    }>;

    for (const lot of lots) {
      const qty = Number(lot.quantity ?? 0);
      if (!Number.isFinite(qty) || qty <= 0) continue;
      await insertStockMovement(qr, {
        userId,
        warehouseId: Number(doc.warehouseId ?? 1),
        bookVariantId: Number(lot.bookVariantId),
        direction: 'OUT',
        sourceType: 'purchase_receipt',
        sourceId: id,
        stockLotId: Number(lot.id),
        lotNumber: lot.lotNumber ?? undefined,
        quantity: qty,
        unitCost: Number(lot.costPrice ?? 0),
        currency: 'UZS',
        exchangeRate: 1,
        movedAt: now,
        notes: `Tovar kirimi #${doc.documentNumber} bekor qilindi`,
        counterpartyType: doc.supplierId ? 'supplier' : undefined,
        counterpartyId: doc.supplierId ?? undefined,
      });
    }

    await reversePurchaseReceiptLedgerEntriesIfAvailable({
      qr,
      logger,
      userId,
      receiptId: id,
      transactionDate: doc.createdAt,
      notes: `Kirim #${doc.documentNumber} bekor qilindi — teskari yozuv`,
    });

    await qr.query(
      `UPDATE stock_lot
       SET "isActive" = false, "deletedAt" = NOW(), "deletedBy" = $1
       WHERE purchase_receipt_id = $2
         AND "isActive" = true`,
      [userId, id],
    );
    await qr.query(
      `UPDATE stock_lot_ownership slo
       SET "isActive" = false, "deletedAt" = NOW(), "deletedBy" = $1
       WHERE slo.stock_lot_id IN (
         SELECT sl.id
         FROM stock_lot sl
         WHERE sl.purchase_receipt_id = $2
       )
         AND slo."isActive" = true`,
      [userId, id],
    );
    await qr.query(
      `UPDATE purchase_receipt
       SET status = 'cancelled', "updatedAt" = NOW(), "updatedBy" = $1
       WHERE id = $2`,
      [userId, id],
    );

    await qr.commitTransaction();
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }
}
