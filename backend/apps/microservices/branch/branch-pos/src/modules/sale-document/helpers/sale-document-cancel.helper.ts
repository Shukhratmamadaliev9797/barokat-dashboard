import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { SaleDocument } from '../entities/sale-document.entity';
import {
  ensureSaleDocumentPartyFinancialAccountId,
  insertInventoryMovement,
  normalizeInventoryMovementCurrency,
  postSaleLedgerEntries,
  toInt,
  toMoney,
  toPositiveOrDefault,
  type InventoryMovementRow,
} from './sale-document-posting-support.helper';

export async function cancelSaleDocument(params: {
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

    const doc = await docRepo.findOne({
      where: { id, isActive: true },
      relations: ['lines', 'payments'],
    });
    if (!doc) throw new NotFoundException('Savdo hujjati topilmadi');
    if (doc.status === 'cancelled') {
      throw new BadRequestException('Savdo hujjati allaqachon bekor qilingan');
    }
    if (doc.status !== 'confirmed') {
      throw new BadRequestException("Faqat 'confirmed' savdo hujjatini bekor qilish mumkin");
    }

    const linkedConfirmedReturn = (await qr.query(
      `
      SELECT id
      FROM branch_sale_return_document
      WHERE sale_document_id = $1
        AND status = 'confirmed'
        AND "isActive" = true
      LIMIT 1
      `,
      [id],
    )) as Array<{ id: number | string }>;
    if (linkedConfirmedReturn.length > 0) {
      throw new BadRequestException(
        "Tasdiqlangan linked qaytarish mavjud bo'lgan savdoni bekor qilib bo'lmaydi",
      );
    }

    const movements = (await qr.query(
      `
      SELECT
        im.id,
        im.book_variant_id AS "bookVariantId",
        im.source_line_id AS "sourceLineId",
        im.batch_id AS "batchId",
        im.quantity,
        im.unit_cost AS "unitCost",
        im.currency,
        im.exchange_rate AS "exchangeRate",
        im.amount_in_uzs AS "amountInUzs"
      FROM inventory_movement im
      WHERE im."isActive" = true
        AND im.source_type = 'sale'
        AND im.source_id = $1
        AND im.direction = 'OUT'
      ORDER BY im.id ASC
      `,
      [id],
    )) as InventoryMovementRow[];

    if ((doc.lines ?? []).some((line) => line.isActive !== false) && movements.length === 0) {
      throw new BadRequestException(
        'Savdo uchun inventory_movement OUT yozuvlari topilmadi; bekor qilish xavfsiz emas',
      );
    }

    const now = new Date();
    for (const movement of movements) {
      const batchId = movement.batchId == null ? null : toInt(movement.batchId);
      const qty = toInt(movement.quantity);
      if (!batchId || qty <= 0) continue;

      const updateResult = (await qr.query(
        `
        UPDATE stock_lot
        SET quantity = COALESCE(quantity, 0) + $1,
            "isActive" = true,
            "deletedAt" = NULL,
            "deletedBy" = NULL,
            "updatedAt" = NOW(),
            "updatedBy" = $2
        WHERE id = $3
        RETURNING id
        `,
        [qty, userId, batchId],
      )) as Array<{ id: number | string }>;
      if (updateResult.length === 0) {
        throw new BadRequestException(
          `Bekor qilishda bog'langan inventory batch topilmadi (batchId=${batchId})`,
        );
      }

      await insertInventoryMovement(qr, {
        userId,
        bookVariantId: toInt(movement.bookVariantId),
        direction: 'IN',
        sourceType: 'sale',
        sourceId: doc.id,
        sourceLineId: movement.sourceLineId == null ? undefined : toInt(movement.sourceLineId),
        batchId,
        quantity: qty,
        unitCost: toMoney(movement.unitCost ?? 0),
        currency: normalizeInventoryMovementCurrency(movement.currency),
        exchangeRate: toPositiveOrDefault(movement.exchangeRate, 1),
        amountInUzs: toMoney(movement.amountInUzs ?? 0),
        movedAt: now,
        notes: `Savdo #${doc.documentNumber} bekor qilindi (stock restore)`,
      });
    }

    const payments = (doc.payments ?? []).filter((p) => p.isActive !== false);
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
      mode: 'cancel',
      financialTransactionService,
    });

    doc.status = 'cancelled';
    doc.updatedBy = userId;
    await docRepo.save(doc);

    await qr.query(
      `
      UPDATE sale_net_profit_snapshot
      SET is_active = false,
          updated_at = NOW()
      WHERE sale_document_id = $1
        AND source_system = 'branch_pos'
      `,
      [doc.id],
    );

    await qr.commitTransaction();
  } catch (error) {
    await qr.rollbackTransaction();
    throw error;
  } finally {
    await qr.release();
  }

  return findOne(id);
}
