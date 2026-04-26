import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { CreateFinancialTransactionDto } from '../../../financial-transaction/dto/create-financial-transaction.dto';
import type { FinancialAccountService } from '../../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../../financial-transaction/services/financial-transaction.service';
import type { SaleDocument } from '../../entities/sale-document.entity';
import type { SalePaymentLine } from '../../entities/sale-payment-line.entity';
import {
  convertAmountByCurrency,
  normalizeLedgerSupportedCurrency,
  round2,
  toMoney,
  toPositiveOrDefault,
} from './sale-document-posting-math.helper';

export async function ensureSaleDocumentPartyFinancialAccountId(params: {
  doc: Pick<SaleDocument, 'partyType' | 'partyId' | 'warehouseId'>;
  qr: QueryRunner;
  financialAccountService: FinancialAccountService;
  ensureEmployeeExists?: (employeeId: number) => Promise<void>;
}): Promise<number | null> {
  const { doc, qr, financialAccountService, ensureEmployeeExists } = params;
  const partyType = doc.partyType;
  const partyId = doc.partyId ?? undefined;
  if (partyType === 'none') {
    const warehouseId = Number(doc.warehouseId ?? 1);
    if (!Number.isInteger(warehouseId) || warehouseId <= 0) {
      throw new BadRequestException('warehouseId musbat integer bo‘lishi shart');
    }
    const account = await financialAccountService.findOrCreate(
      'warehouse',
      warehouseId,
      qr,
    );
    return account.id;
  }

  if (!partyId || !Number.isInteger(partyId) || partyId <= 0) {
    throw new BadRequestException('partyId musbat integer bo‘lishi shart');
  }

  if (partyType === 'employee') {
    if (ensureEmployeeExists) {
      await ensureEmployeeExists(partyId);
    } else {
      const users = (await qr.query(`SELECT id FROM "user" WHERE id = $1 LIMIT 1`, [partyId])) as Array<{ id: number | string }>;
      if (users.length === 0) throw new BadRequestException('Hodim (user) topilmadi');
    }
    const account = await financialAccountService.findOrCreate('employee', partyId, qr);
    return account.id;
  }

  if (partyType === 'customer' || partyType === 'supplier') {
    const tableName = partyType === 'customer' ? 'client' : 'supplier';
    const ownerType = partyType === 'customer' ? 'customer' : 'supplier';
    const rows = (await qr.query(
      `SELECT id FROM ${tableName} WHERE id = $1 LIMIT 1 FOR UPDATE`,
      [partyId],
    )) as Array<{ id: number | string }>;
    if (rows.length === 0) {
      throw new BadRequestException(
        partyType === 'customer' ? 'Klient topilmadi' : 'Ta`minotchi topilmadi',
      );
    }
    const account = await financialAccountService.findOrCreate(ownerType, partyId, qr);
    await qr.query(
      `UPDATE ${tableName}
       SET financial_account_id = $1,
           "updatedAt" = NOW()
       WHERE id = $2
         AND (financial_account_id IS NULL OR financial_account_id <> $1)`,
      [account.id, partyId],
    );
    return account.id;
  }

  throw new BadRequestException('partyType qo‘llab-quvvatlanmaydi');
}

export async function postSaleLedgerEntries(params: {
  qr: QueryRunner;
  doc: SaleDocument;
  payments: SalePaymentLine[];
  financialAccountId: number | null;
  transactionDate: Date;
  mode: 'confirm' | 'cancel';
  financialTransactionService: FinancialTransactionService;
}): Promise<void> {
  const { qr, doc, payments, financialAccountId, transactionDate, mode, financialTransactionService } = params;
  if (!financialAccountId) return;

  const grandTotal = toMoney(doc.grandTotal);
  const docExchangeRate = doc.currency === 'USD' ? toPositiveOrDefault(doc.exchangeRate, 1) : 1;
  const docNumber = doc.documentNumber;
  const isCancel = mode === 'cancel';
  const saleReferenceType = 'sale';
  const walletCurrency =
    doc.walletCurrency === 'USD' || doc.walletCurrency === 'UZS' ? doc.walletCurrency : doc.currency;

  const saleAmount = convertAmountByCurrency(grandTotal, doc.currency, walletCurrency, docExchangeRate);
  const saleExchangeRate = walletCurrency === 'USD' ? docExchangeRate : 1;
  if (saleAmount > 0) {
    await financialTransactionService.createEntry(
      {
        financialAccountId,
        type: 'SALE',
        direction: isCancel ? 'CREDIT' : 'DEBIT',
        amount: saleAmount,
        currency: walletCurrency,
        exchangeRate: saleExchangeRate,
        referenceId: doc.id,
        referenceType: saleReferenceType,
        branchId: doc.warehouseId ?? undefined,
        transactionDate,
        notes: isCancel
          ? `Savdo #${docNumber} bekor qilindi (asosiy yozuv teskari)`
          : `Savdo #${docNumber} tasdiqlandi`,
      } satisfies CreateFinancialTransactionDto,
      qr,
    );
  }

  for (const payment of payments) {
    if (payment.method === 'DEBT_BOOK') continue;
    const amount = toMoney(payment.amount);
    if (amount <= 0) continue;
    const currency = normalizeLedgerSupportedCurrency(payment.currency);
    const exchangeRate = currency === 'USD' ? toPositiveOrDefault(payment.exchangeRate, 1) : 1;
    await financialTransactionService.createEntry(
      {
        financialAccountId,
        type: 'ADJUSTMENT',
        direction: isCancel ? 'DEBIT' : 'CREDIT',
        amount,
        currency,
        exchangeRate,
        paymentMethod: payment.method,
        referenceId: doc.id,
        referenceType: saleReferenceType,
        branchId: doc.warehouseId ?? undefined,
        transactionDate,
        notes: isCancel
          ? `Savdo #${docNumber} bekor qilindi (to'lov teskari yozuv)`
          : `Savdo #${docNumber} to'lov satri`,
      } satisfies CreateFinancialTransactionDto,
      qr,
    );
  }
}
