import { BadRequestException, Logger } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { PaymentMethod } from '../../financial-transaction/helpers/financial-transaction.enums';
import type { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import {
  resolveSupplierFinancialAccountId,
  resolveWarehouseExpenseAccountIdIfAvailable,
} from './purchase-receipt-ledger-account.helper';
import { reversePurchaseReceiptLedgerEntriesIfAvailable } from './purchase-receipt-ledger-reversal.helper';

export function resolvePurchaseReceiptRate(currency: string, rawRate?: string): number {
  if (currency !== 'USD') return 1;
  const rate = Number(rawRate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException('USD purchase receipt requires exchangeRate > 0');
  }
  return rate;
}

export function calculatePurchaseReceiptTotal(lines: PurchaseReceiptLine[]): number {
  return Number(
    lines
      .reduce((sum, line) => sum + Number(line.incomingPrice ?? 0) * line.quantity, 0)
      .toFixed(2),
  );
}

export function calculatePurchaseReceiptSupplierSubtotal(lines: PurchaseReceiptLine[]): number {
  return Number(
    lines
      .reduce((sum, line) => sum + Number(line.supplierPrice ?? 0) * line.quantity, 0)
      .toFixed(2),
  );
}

export function calculatePurchaseReceiptExtraCostTotal(
  lines: PurchaseReceiptLine[],
  totalExtraCostRaw?: string,
): number {
  const declared = Number(totalExtraCostRaw ?? 0);
  if (Number.isFinite(declared) && declared > 0) {
    return Number(declared.toFixed(2));
  }

  return Number(
    lines
      .reduce((sum, line) => sum + Number(line.extraCostPerUnit ?? 0) * line.quantity, 0)
      .toFixed(2),
  );
}

export async function createPurchaseReceiptLedgerEntryIfAvailable(params: {
  qr: QueryRunner;
  logger: Logger;
  userId: string;
  receiptId: number;
  documentNumber?: string;
  supplierId?: number;
  financialAccountId?: number;
  purchaseCurrency: string;
  exchangeRate?: string;
  transactionDate: Date;
  amount: number;
  type: 'KIRIM' | 'ADJUSTMENT' | 'SUPPLIER_PAYMENT';
  direction: 'DEBIT' | 'CREDIT';
  notes: string;
  paymentMethod?: PaymentMethod;
}): Promise<void> {
  const {
    qr,
    logger,
    userId,
    receiptId,
    supplierId,
    financialAccountId,
    purchaseCurrency,
    exchangeRate,
    transactionDate,
    amount,
    type,
    direction,
    notes,
    paymentMethod,
  } = params;

  if (!amount || amount <= 0) return;

  const tableRows = (await qr.query(
    `SELECT to_regclass('public.financial_transaction')::text AS regclass`,
  )) as Array<{ regclass: string | null }>;
  const tableCheck = tableRows[0];
  if (!tableCheck?.regclass) {
    logger.warn('financial_transaction table not found; ledger posting skipped');
    return;
  }

  let targetFinancialAccountId = financialAccountId ?? null;
  if (!targetFinancialAccountId) {
    if (!supplierId) {
      logger.warn(`Receipt ${receiptId} has no supplier; ledger posting skipped`);
      return;
    }

    targetFinancialAccountId = await resolveSupplierFinancialAccountId({
      qr,
      supplierId,
      userId,
      logger,
    });
    if (!targetFinancialAccountId) {
      logger.warn(
        `Supplier ${supplierId} has no financial_account_id; ledger posting skipped for receipt ${receiptId}`,
      );
      return;
    }
  }

  const currency = purchaseCurrency === 'USD' ? 'USD' : 'UZS';
  const rate = currency === 'USD' ? resolvePurchaseReceiptRate(currency, exchangeRate) : 1;
  const amountInUzs = Number((amount * rate).toFixed(2));

  await qr.query(
    `INSERT INTO financial_transaction
       (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
        payment_method, reference_id, reference_type, transaction_date, notes,
        "isActive", "createdAt", "updatedAt", "createdBy")
     VALUES
       ($1, $2, $3, $4, $5, $6, $7,
        $8, $9, 'purchase_receipt', $10, $11,
        true, NOW(), NOW(), $12)`,
    [
      targetFinancialAccountId,
      type,
      direction,
      amount.toFixed(2),
      currency,
      rate,
      amountInUzs.toFixed(2),
      paymentMethod ?? null,
      receiptId,
      transactionDate,
      notes,
      userId,
    ],
  );
}

export {
  resolveWarehouseExpenseAccountIdIfAvailable,
  reversePurchaseReceiptLedgerEntriesIfAvailable,
};
