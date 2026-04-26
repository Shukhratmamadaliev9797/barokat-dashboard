import { EntityManager } from 'typeorm';
import { OriginalBranchPaymentRow } from './branch-payment.types';

export async function insertBranchPaymentReversal(
  manager: EntityManager,
  original: OriginalBranchPaymentRow,
  paymentId: number,
): Promise<number> {
  const branchId = Number(original.branchId ?? original.ownerId ?? 0);
  const amount = Number(original.amount ?? 0);
  const exchangeRate = Number(original.exchangeRate ?? 1);
  const amountInUzs = Number(original.amountInUzs ?? amount * exchangeRate);
  const transactionDate = original.transactionDate
    ? new Date(original.transactionDate)
    : new Date();
  const currency =
    typeof original.currency === 'string' && original.currency.trim().length > 0
      ? original.currency.toUpperCase()
      : 'UZS';

  const inserted = await manager.query<Array<{ id: number | string }>>(
    `
    INSERT INTO financial_transaction
      (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
       payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
       "isActive", "createdAt", "updatedAt")
    VALUES
      ($1, 'ADJUSTMENT', 'DEBIT', $2, $3, $4, $5,
       $6, $7, 'branch_payment_reversal', $8, $9, $10,
       true, NOW(), NOW())
    RETURNING id
    `,
    [
      Number(original.accountId),
      amount.toFixed(2),
      currency,
      Number.isFinite(exchangeRate) && exchangeRate > 0
        ? exchangeRate.toFixed(4)
        : '1.0000',
      Number.isFinite(amountInUzs) ? amountInUzs.toFixed(2) : amount.toFixed(2),
      original.paymentMethod,
      paymentId,
      Number.isFinite(branchId) && branchId > 0 ? branchId : null,
      transactionDate.toISOString(),
      `Bekor qilindi (payment #${paymentId})${original.notes ? ` | ${original.notes}` : ''}`,
    ],
  );

  return Number(inserted[0]?.id ?? 0) || 0;
}
