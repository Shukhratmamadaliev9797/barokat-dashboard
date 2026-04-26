import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { SaleDocument } from '../entities/sale-document.entity';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import {
  ensureSaleDocumentPartyFinancialAccountId,
  fixed2,
  insertInventoryMovement,
  normalizeInventoryBatchUnitCost,
  postSaleLedgerEntries,
  round2,
  toInt,
  type InventoryBatchFifoRow,
} from './sale-document-posting-support.helper';
import { upsertSaleNetProfitSnapshots } from './sale-document-confirm-support.helper';

export async function confirmSaleDocument(params: {
  id: number;
  userId: string;
  dataSource: DataSource;
  findOne: (id: number) => Promise<SaleDocument>;
  ensureEmployeeExists: (employeeId: number) => Promise<void>;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
}): Promise<SaleDocument> {
  const {
    id,
    userId,
    dataSource,
    findOne,
    ensureEmployeeExists,
    financialAccountService,
    financialTransactionService,
  } = params;
  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const docRepo = qr.manager.getRepository(SaleDocument);
    const lineRepo = qr.manager.getRepository(SaleDocumentLine);

    const doc = await docRepo.findOne({
      where: { id, isActive: true },
      relations: ['lines', 'payments'],
    });
    if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');
    if (doc.status !== 'draft' && doc.status !== 'archived') {
      throw new BadRequestException("Faqat 'draft' yoki 'archived' savdo hujjatini tasdiqlash mumkin");
    }

    const lines = (doc.lines ?? []).filter((line) => line.isActive !== false);
    const payments = (doc.payments ?? []).filter((payment) => payment.isActive !== false);
    if (lines.length === 0) {
      throw new BadRequestException("Savdo hujjatida kamida bitta satr bo'lishi kerak");
    }

    const now = new Date();

    for (const line of lines) {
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
      const reservedQuantity = Math.max(0, Math.min(line.quantity, toInt(line.reservedQuantity)));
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
        if (remaining <= 0) break;

        const batchId = toInt(batch.id);
        const batchQty = toInt(batch.quantity);
        if (batchQty <= 0) continue;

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
    }

    await lineRepo.save(lines);

    await upsertSaleNetProfitSnapshots(qr, doc, lines, now);

    const financialAccountId = await ensureSaleDocumentPartyFinancialAccountId({
      doc,
      qr,
      financialAccountService,
      ensureEmployeeExists,
    });
    await postSaleLedgerEntries({
      qr,
      doc,
      payments,
      financialAccountId,
      transactionDate: now,
      mode: 'confirm',
      financialTransactionService,
    });

    doc.status = 'confirmed';
    doc.confirmedAt = now;
    doc.confirmedBy = userId;
    doc.updatedBy = userId;
    await docRepo.save(doc);

    await qr.commitTransaction();
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }

  return findOne(id);
}
