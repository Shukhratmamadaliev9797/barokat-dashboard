import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { SaleDocument } from '../entities/sale-document.entity';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import {
  ensureSaleDocumentPartyFinancialAccountId,
  postSaleLedgerEntries,
} from './sale-document-posting-support.helper';
import {
  consumeReservedAndFifoForLine,
  upsertSaleNetProfitSnapshot,
} from './sale-document-confirm-support.helper';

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
      throw new BadRequestException(
        "Faqat 'draft' yoki 'archived' savdo hujjatini tasdiqlash mumkin",
      );
    }

    const lines = (doc.lines ?? []).filter((line) => line.isActive !== false);
    const payments = (doc.payments ?? []).filter(
      (payment) => payment.isActive !== false,
    );
    if (lines.length === 0) {
      throw new BadRequestException(
        "Savdo hujjatida kamida bitta satr bo'lishi kerak",
      );
    }

    const now = new Date();

    for (const line of lines) {
      await consumeReservedAndFifoForLine({
        qr,
        doc,
        line,
        userId,
        now,
      });
    }

    await lineRepo.save(lines);

    for (const line of lines) {
      await upsertSaleNetProfitSnapshot({
        qr,
        doc,
        line,
        now,
      });
    }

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
