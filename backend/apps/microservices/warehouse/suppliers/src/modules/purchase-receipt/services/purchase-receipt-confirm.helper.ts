import { BadRequestException, Logger, NotFoundException } from '@nestjs/common';
import type { DataSource, Repository } from 'typeorm';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import {
  calculatePurchaseReceiptExtraCostTotal,
  calculatePurchaseReceiptSupplierSubtotal,
  calculatePurchaseReceiptTotal,
  resolvePurchaseReceiptRate,
} from '../helpers/purchase-receipt-ledger.helper';
import {
  assertActiveBookVariants,
  buildReceiptLotNumber,
  insertStockMovement,
} from './purchase-receipt-confirm-utils.helper';
import { createPurchaseReceiptConfirmLedgerEntries } from './purchase-receipt-confirm-ledger.helper';

export async function confirmPurchaseReceiptDoc(params: {
  dataSource: DataSource;
  repo: Repository<PurchaseReceipt>;
  lineRepo: Repository<PurchaseReceiptLine>;
  id: number;
  userId: string;
  logger: Logger;
}): Promise<void> {
  const { dataSource, repo, lineRepo, id, userId, logger } = params;
  const doc = await repo.findOne({ where: { id, isActive: true } });
  if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');
  if (doc.status !== 'confirmed') {
    throw new BadRequestException(
      "Faqat 'confirmed' holatdagi hujjatni tasdiqlash mumkin",
    );
  }

  const lines = await lineRepo.find({
    where: { purchaseReceiptId: id, isActive: true },
    order: { id: 'ASC' },
  });
  if (lines.length === 0) {
    throw new BadRequestException("Hujjatda kamida bitta satr bo'lishi kerak");
  }

  await assertActiveBookVariants({ repoQuery: dataSource.query.bind(dataSource), ids: lines.map((line) => line.bookVariantId) });

  const rate = resolvePurchaseReceiptRate(doc.purchaseCurrency, doc.exchangeRate);
  const now = new Date();
  const totalAmount = calculatePurchaseReceiptTotal(lines);
  const supplierSubtotal = calculatePurchaseReceiptSupplierSubtotal(lines);
  const extraCostAmount = calculatePurchaseReceiptExtraCostTotal(lines, doc.totalExtraCost);
  const supplierAmount = Number(Math.max(0, Math.min(totalAmount, supplierSubtotal || totalAmount)).toFixed(2));
  const supplierPaymentAmount = Number(Math.max(0, Math.min(supplierAmount, Number(doc.supplierPaymentAmount ?? 0))).toFixed(2));
  const supplierDebtAmount = Number(Math.max(0, supplierAmount - supplierPaymentAmount).toFixed(2));
  const warehouseExtraAmount = Number(Math.max(0, Math.min(totalAmount - supplierAmount, extraCostAmount)).toFixed(2));

  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    for (const line of lines) {
      const incomingUzs = (Number(line.incomingPrice) * rate).toFixed(2);
      const supplierUzs = (Number(line.supplierPrice) * rate).toFixed(2);
      const wholesaleUzs = (Number(line.wholesalePrice) * rate).toFixed(2);
      const saleUzs = (Number(line.salePrice) * rate).toFixed(2);
      const retailUzs = (Number(line.retailPrice) * rate).toFixed(2);
      const baseLotDate = doc.createdAt ?? now;
      const batchNum =
        line.lotNumber?.trim() ||
        buildReceiptLotNumber(baseLotDate, line.bookVariantId);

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
          incomingUzs,
          supplierUzs,
          wholesaleUzs,
          saleUzs,
          retailUzs,
          doc.createdAt,
          doc.supplierId ?? null,
          id,
          batchNum,
          userId,
        ],
      )) as Array<{ id: number | string }>;

      const stockLotId = Number(insertedLots[0]?.id ?? 0);
      if (!Number.isInteger(stockLotId) || stockLotId <= 0) {
        throw new BadRequestException('Kirim uchun stock_lot yaratib bo‘lmadi');
      }

      await qr.query(
        `INSERT INTO stock_lot_ownership
          (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt", "createdBy")
         VALUES ($1, 'warehouse', $2, true, NOW(), NOW(), $3)`,
        [stockLotId, Number(doc.warehouseId ?? 1), userId],
      );
      await qr.query(
        `UPDATE purchase_receipt_line
         SET lot_number = $1, "updatedAt" = NOW(), "updatedBy" = $3
         WHERE id = $2`,
        [batchNum, line.id, userId],
      );
      await insertStockMovement(qr, {
        userId,
        warehouseId: Number(doc.warehouseId ?? 1),
        bookVariantId: Number(line.bookVariantId),
        direction: 'IN',
        sourceType: 'purchase_receipt',
        sourceId: id,
        sourceLineId: Number(line.id),
        stockLotId,
        lotNumber: batchNum,
        quantity: Number(line.quantity),
        unitCost: Number(incomingUzs),
        currency: 'UZS',
        exchangeRate: 1,
        movedAt: doc.createdAt ?? now,
        notes: `Tovar kirimi #${doc.documentNumber}`,
        counterpartyType: doc.supplierId ? 'supplier' : undefined,
        counterpartyId: doc.supplierId ?? undefined,
      });
    }

    await createPurchaseReceiptConfirmLedgerEntries({
      qr,
      logger,
      userId,
      id,
      doc,
      supplierDebtAmount,
      supplierPaymentAmount,
      warehouseExtraAmount,
    });

    await qr.query(
      `UPDATE purchase_receipt
       SET status = 'confirmed',
           confirmed_by = $1,
           "updatedAt" = NOW(),
           "updatedBy" = $1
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
