import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { CreateFinancialTransactionDto } from '../../financial-transaction/dto/create-financial-transaction.dto';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import type { SalePartyType } from '../../sale-document/helpers/sale-document.enums';
import type { SaleReturnDocument } from '../entities/sale-return-document.entity';
import { assertPositivePartyId, toMoney, toPositiveOrDefault } from './sale-return-core-support.helper';

export async function ensurePartyFinancialAccountId(params: {
  partyType: SalePartyType;
  partyId: number;
  qr: QueryRunner;
  financialAccountService: FinancialAccountService;
}): Promise<number> {
  const { partyType, partyId, qr, financialAccountService } = params;
  assertPositivePartyId(partyId);

  if (partyType === 'employee') {
    const users = (await qr.query(`SELECT id FROM "user" WHERE id = $1 LIMIT 1`, [partyId])) as Array<{
      id: number | string;
    }>;
    if (users.length === 0) throw new BadRequestException('Hodim (user) topilmadi');
    const account = await financialAccountService.findOrCreate('employee', partyId, qr);
    return account.id;
  }

  if (partyType === 'customer' || partyType === 'supplier') {
    const tableName = partyType === 'customer' ? 'client' : 'supplier';
    const ownerType = partyType === 'customer' ? 'customer' : 'supplier';
    const rows = (await qr.query(`SELECT id FROM ${tableName} WHERE id = $1 LIMIT 1 FOR UPDATE`, [
      partyId,
    ])) as Array<{ id: number | string }>;
    if (rows.length === 0) {
      throw new BadRequestException(
        partyType === 'customer' ? 'Klient topilmadi' : 'Ta`minotchi topilmadi',
      );
    }

    const account = await financialAccountService.findOrCreate(ownerType, partyId, qr);
    await qr.query(
      `
      UPDATE ${tableName}
      SET financial_account_id = $1,
          "updatedAt" = NOW()
      WHERE id = $2
        AND (financial_account_id IS NULL OR financial_account_id <> $1)
      `,
      [account.id, partyId],
    );
    return account.id;
  }

  throw new BadRequestException('partyType qo‘llab-quvvatlanmaydi');
}

export async function postReturnLedgerEntries(params: {
  qr: QueryRunner;
  userId: string;
  doc: SaleReturnDocument;
  financialAccountId: number;
  transactionDate: Date;
  financialTransactionService: FinancialTransactionService;
}): Promise<void> {
  const { qr, doc, financialAccountId, transactionDate, financialTransactionService } = params;

  const refundTotal = toMoney(doc.refundTotal);
  if (refundTotal <= 0) return;

  const docExchangeRate = doc.currency === 'USD' ? toPositiveOrDefault(doc.exchangeRate, 1) : 1;

  await financialTransactionService.createEntry(
    {
      financialAccountId,
      type: 'SALE',
      direction: 'CREDIT',
      amount: refundTotal,
      currency: doc.currency,
      exchangeRate: docExchangeRate,
      referenceId: doc.id,
      referenceType: 'sale_return',
      transactionDate,
      notes: `Qaytarish #${doc.documentNumber} tasdiqlandi (savdo teskari yozuv)`,
    } satisfies CreateFinancialTransactionDto,
    qr,
  );

  if (doc.refundMethod && doc.refundMethod !== 'DEBT_BOOK') {
    await financialTransactionService.createEntry(
      {
        financialAccountId,
        type: 'ADJUSTMENT',
        direction: 'DEBIT',
        amount: refundTotal,
        currency: doc.currency,
        exchangeRate: docExchangeRate,
        paymentMethod: doc.refundMethod as CreateFinancialTransactionDto['paymentMethod'],
        referenceId: doc.id,
        referenceType: 'sale_return',
        transactionDate,
        notes: `Qaytarish #${doc.documentNumber} refund to'lovi`,
      } satisfies CreateFinancialTransactionDto,
      qr,
    );
  }
}
