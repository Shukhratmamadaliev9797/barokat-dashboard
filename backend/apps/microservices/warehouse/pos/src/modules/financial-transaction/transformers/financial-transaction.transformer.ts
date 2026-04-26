import type { FinancialTransactionResponseDto } from '../dto/financial-transaction-response.dto';
import type { FinancialTransaction } from '../entities/financial-transaction.entity';

export function toFinancialTransactionResponse(
  item: FinancialTransaction,
): FinancialTransactionResponseDto {
  return {
    id: item.id,
    financialAccountId: item.financialAccountId,
    type: item.type,
    direction: item.direction,
    amount: toNumber(item.amount),
    currency: item.currency,
    exchangeRate: toNumber(item.exchangeRate),
    amountInUzs: toNumber(item.amountInUzs),
    paymentMethod: item.paymentMethod ?? null,
    referenceId: item.referenceId ?? null,
    referenceType: item.referenceType ?? null,
    branchId: item.branchId ?? null,
    transactionDate: item.transactionDate,
    notes: item.notes ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

function toNumber(value: string | number | null | undefined): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return Number(num.toFixed(2));
}
