import { Logger } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import type { PaymentMethod } from '../../financial-transaction/helpers/financial-transaction.enums';
import { resolvePurchaseReceiptRate } from './purchase-receipt-ledger-calculation.helper';
import { resolveSupplierFinancialAccountId } from './purchase-receipt-ledger-account.helper';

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
    logger.warn(
      'financial_transaction table not found; ledger posting skipped',
    );
    return;
  }

  let targetFinancialAccountId = financialAccountId ?? null;
  if (!targetFinancialAccountId) {
    if (!supplierId) {
      logger.warn(
        `Receipt ${receiptId} has no supplier; ledger posting skipped`,
      );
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
  const rate =
    currency === 'USD' ? resolvePurchaseReceiptRate(currency, exchangeRate) : 1;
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

export async function reversePurchaseReceiptLedgerEntriesIfAvailable(params: {
  qr: QueryRunner;
  logger: Logger;
  userId: string;
  receiptId: number;
  transactionDate: Date;
  notes: string;
}): Promise<void> {
  const { qr, logger, userId, receiptId, transactionDate, notes } = params;
  const tableRows = (await qr.query(
    `SELECT to_regclass('public.financial_transaction')::text AS regclass`,
  )) as Array<{ regclass: string | null }>;
  const tableCheck = tableRows[0];
  if (!tableCheck?.regclass) {
    logger.warn(
      'financial_transaction table not found; ledger reversal skipped',
    );
    return;
  }

  const sourceRows = (await qr.query(
    `SELECT
       id,
       financial_account_id AS "financialAccountId",
       direction,
       amount,
       type,
       currency,
       exchange_rate AS "exchangeRate",
       amount_in_uzs AS "amountInUzs",
       payment_method AS "paymentMethod"
     FROM financial_transaction
     WHERE "isActive" = true
       AND reference_id = $1
       AND reference_type IN ('purchase_receipt', 'kirim_document')
     ORDER BY id ASC`,
    [receiptId],
  )) as Array<{
    id: number | string;
    financialAccountId: number | string;
    direction: string;
    type: string;
    amount: number | string;
    currency: string;
    exchangeRate: number | string;
    amountInUzs: number | string;
    paymentMethod: string | null;
  }>;

  if (sourceRows.length === 0) {
    logger.warn(
      `No ledger rows found for receipt ${receiptId}; reversal skipped`,
    );
    return;
  }

  for (const row of sourceRows) {
    const reverseDirection = row.direction === 'CREDIT' ? 'DEBIT' : 'CREDIT';
    await qr.query(
      `INSERT INTO financial_transaction
         (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
          payment_method, reference_id, reference_type, transaction_date, notes,
          "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES
         ($1, 'ADJUSTMENT', $2, $3, $4, $5, $6,
          $7, $8, 'purchase_receipt', $9, $10,
          true, NOW(), NOW(), $11)`,
      [
        Number(row.financialAccountId),
        reverseDirection,
        Number(row.amount).toFixed(2),
        row.currency,
        Number(row.exchangeRate).toFixed(4),
        Number(row.amountInUzs).toFixed(2),
        row.paymentMethod,
        receiptId,
        transactionDate,
        `${notes} (sourceTx:${row.id}, sourceType:${row.type})`,
        userId,
      ],
    );
  }
}
