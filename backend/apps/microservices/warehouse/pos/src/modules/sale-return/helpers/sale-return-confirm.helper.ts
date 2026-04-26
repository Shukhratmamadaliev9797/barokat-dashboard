import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { SaleReturnDocument } from '../entities/sale-return-document.entity';
import {
  resolveEffectivePartyForReturn,
  type LinkedSaleHeaderRow,
} from './sale-return-core-support.helper';
import { ensurePartyFinancialAccountId, postReturnLedgerEntries } from './sale-return-financial-support.helper';
import {
  loadLinkedSaleConfirmContext,
  updateLinkedSaleAfterReturn,
} from './sale-return-confirm-linked.helper';
import { validateLinesAndApplyReturnRestock } from './sale-return-confirm-restock.helper';

export async function confirmSaleReturn(params: {
  id: number;
  userId: string;
  dataSource: DataSource;
  findOne: (id: number) => Promise<SaleReturnDocument>;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
}): Promise<SaleReturnDocument> {
  const { id, userId, dataSource, findOne, financialAccountService, financialTransactionService } = params;
  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.startTransaction();

  try {
    const docRepo = qr.manager.getRepository(SaleReturnDocument);
    const doc = await docRepo.findOne({
      where: { id, isActive: true },
      relations: ['lines'],
    });
    if (!doc) throw new NotFoundException('Qaytarish hujjati topilmadi');
    if (doc.status !== 'draft') {
      throw new BadRequestException("Faqat 'draft' qaytarish hujjatini tasdiqlash mumkin");
    }

    const lines = (doc.lines ?? []).filter((line) => line.isActive !== false);
    if (lines.length === 0) {
      throw new BadRequestException("Qaytarish hujjatida kamida bitta satr bo'lishi kerak");
    }

    const now = new Date();
    const { linkedSale, linkedSaleLineMap } = await loadLinkedSaleConfirmContext({ doc, qr });
    const returnQtyBySaleLine = await validateLinesAndApplyReturnRestock({
      doc,
      qr,
      userId,
      now,
      lines,
      linkedSaleLineMap,
    });

    await updateLinkedSaleAfterReturn({
      doc,
      qr,
      userId,
      linkedSaleLineMap,
      returnQtyBySaleLine,
    });

    await maybePostReturnLedger({
      qr,
      userId,
      doc,
      linkedSale,
      financialAccountService,
      financialTransactionService,
      transactionDate: now,
    });

    doc.status = 'confirmed';
    doc.approvedBy = userId;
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

async function maybePostReturnLedger(params: {
  qr: ReturnType<DataSource['createQueryRunner']>;
  userId: string;
  doc: SaleReturnDocument;
  linkedSale: LinkedSaleHeaderRow | null;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
  transactionDate: Date;
}): Promise<void> {
  const {
    qr,
    userId,
    doc,
    linkedSale,
    financialAccountService,
    financialTransactionService,
    transactionDate,
  } = params;

  const effectiveParty = resolveEffectivePartyForReturn(doc, linkedSale);
  let financialAccountId: number;
  if (effectiveParty.partyType === 'none' || !effectiveParty.partyId) {
    const warehouseId = Number(linkedSale?.warehouseId ?? 1);
    if (!Number.isInteger(warehouseId) || warehouseId <= 0) {
      throw new BadRequestException('linked sale uchun warehouse_id topilmadi');
    }
    financialAccountId = (
      await financialAccountService.findOrCreate('warehouse', warehouseId, qr)
    ).id;
  } else {
    if (doc.partyType === 'none') {
      doc.partyType = effectiveParty.partyType;
      doc.partyId = effectiveParty.partyId;
    }
    financialAccountId = await ensurePartyFinancialAccountId({
      partyType: effectiveParty.partyType,
      partyId: effectiveParty.partyId,
      qr,
      financialAccountService,
    });
  }

  await postReturnLedgerEntries({
    qr,
    userId,
    doc,
    financialAccountId,
    transactionDate,
    financialTransactionService,
  });
}
