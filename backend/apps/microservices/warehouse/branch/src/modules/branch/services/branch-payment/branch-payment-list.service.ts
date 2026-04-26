import { DataSource } from 'typeorm';
import { BranchPaymentQueryDto } from '../../dto/branch-payment-query.dto';
import { BranchPaymentListResponseDto } from '../../dto/branch-payment-response.dto';
import { currencyToPaymentType } from './branch-payment.types';

export async function listBranchPayments(
  dataSource: DataSource,
  query: BranchPaymentQueryDto,
): Promise<BranchPaymentListResponseDto> {
  const page = Math.max(1, Number(query.page ?? 1));
  const limit = Math.min(200, Math.max(1, Number(query.limit ?? 50)));
  const offset = (page - 1) * limit;
  const statusFilter =
    query.status === 'cancelled' || query.status === 'all'
      ? query.status
      : 'active';
  const reversalExistsSql = `EXISTS (
    SELECT 1
    FROM financial_transaction ft_rev
    WHERE ft_rev."isActive" = true
      AND ft_rev.reference_type = 'branch_payment_reversal'
      AND ft_rev.reference_id = ft.id
  )`;

  const params: Array<number | string> = [];
  const where: string[] = [
    `ft."isActive" = true`,
    `ft.reference_type = 'branch_payment'`,
  ];
  if (query.branchId) {
    params.push(query.branchId);
    where.push(`fa.owner_type = 'branch'`);
    where.push(`fa.owner_id = $${params.length}`);
  } else {
    where.push(`fa.owner_type = 'branch'`);
  }
  if (statusFilter === 'active') {
    where.push(`NOT ${reversalExistsSql}`);
  } else if (statusFilter === 'cancelled') {
    where.push(reversalExistsSql);
  }

  const countRows = await dataSource.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM financial_transaction ft
    JOIN financial_account fa ON fa.id = ft.financial_account_id
    WHERE ${where.join(' AND ')}
    `,
    params,
  );
  const count = Number(countRows[0]?.count ?? 0) || 0;

  const listParams = [...params, limit, offset];
  const rows = await dataSource.manager.query<
    Array<{
      id: number | string;
      branchId: number | string;
      branchName: string | null;
      currency: string;
      amount: string | number;
      transactionDate: string;
      notes: string | null;
      status: string;
    }>
  >(
    `
    SELECT
      ft.id,
      fa.owner_id AS "branchId",
      b.name AS "branchName",
      ft.currency,
      ft.amount,
      ft.transaction_date AS "transactionDate",
      ft.notes,
      CASE
        WHEN ${reversalExistsSql} THEN 'cancelled'
        ELSE 'active'
      END AS status
    FROM financial_transaction ft
    JOIN financial_account fa ON fa.id = ft.financial_account_id
    LEFT JOIN branch b ON b.id = fa.owner_id
    WHERE ${where.join(' AND ')}
    ORDER BY ft.transaction_date DESC, ft.id DESC
    LIMIT $${listParams.length - 1}
    OFFSET $${listParams.length}
    `,
    listParams,
  );

  return {
    count,
    results: rows.map((row) => ({
      id: Number(row.id),
      branchId: Number(row.branchId),
      branchName: String(row.branchName ?? `Fillial #${row.branchId}`),
      paymentType: currencyToPaymentType(row.currency),
      amount: Number(row.amount ?? 0),
      documentNumber:
        `BPM-${new Date(row.transactionDate ?? Date.now()).getFullYear()}-${String(row.id).padStart(4, '0')}`,
      transactionDate: String(row.transactionDate ?? new Date().toISOString()),
      notes: row.notes ?? null,
      status:
        String(row.status ?? '').toLowerCase() === 'cancelled'
          ? 'cancelled'
          : 'active',
    })),
    totalPages: Math.ceil(count / limit) || 1,
    page,
    limit,
  };
}
