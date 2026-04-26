import { BadRequestException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BranchBalanceResponseDto } from '../../dto/branch-balance-response.dto';
import { ensureBranchFinancialAccountId } from './branch-payment-account.service';

export async function getBranchPaymentBalance(
  dataSource: DataSource,
  branchId: number,
): Promise<BranchBalanceResponseDto> {
  if (!Number.isInteger(branchId) || branchId <= 0) {
    throw new BadRequestException('branchId must be a positive integer');
  }
  const branch = await dataSource.manager.query<Array<{ id: number | string }>>(
    `
    SELECT id
    FROM branch
    WHERE id = $1
      AND "isActive" = true
    LIMIT 1
    `,
    [branchId],
  );
  if (!branch) throw new NotFoundException('Fillial topilmadi');

  const accountId = await ensureBranchFinancialAccountId(
    branchId,
    dataSource.manager,
  );

  const rows = await dataSource.manager.query<
    Array<{ currency: string; debit: string | number; credit: string | number }>
  >(
    `
    SELECT
      ft.currency,
      COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,
      COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit
    FROM financial_transaction ft
    WHERE ft."isActive" = true
      AND ft.financial_account_id = $1
    GROUP BY ft.currency
    `,
    [accountId],
  );

  const byCurrency = new Map<string, { debit: number; credit: number }>();
  for (const row of rows) {
    byCurrency.set(String(row.currency).toUpperCase(), {
      debit: Number(row.debit ?? 0),
      credit: Number(row.credit ?? 0),
    });
  }

  return {
    accountId,
    rows: (['UZS', 'USD', 'CARD'] as const).map((currency) => {
      const item = byCurrency.get(currency) ?? { debit: 0, credit: 0 };
      return {
        currency,
        debit: item.debit,
        credit: item.credit,
        balance: Number((item.debit - item.credit).toFixed(2)),
      };
    }),
  };
}
