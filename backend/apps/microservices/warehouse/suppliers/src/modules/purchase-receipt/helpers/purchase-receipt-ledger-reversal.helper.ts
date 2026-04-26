import type { Logger } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';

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
    logger.warn('financial_transaction table not found; ledger reversal skipped');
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
    logger.warn(`No ledger rows found for receipt ${receiptId}; reversal skipped`);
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
