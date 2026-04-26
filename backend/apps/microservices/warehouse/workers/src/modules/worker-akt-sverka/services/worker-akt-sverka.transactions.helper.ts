import type { DataSource } from 'typeorm';
import type { WorkerAktSverkaTransactionsQueryDto } from '../dto/worker-akt-sverka-transactions-query.dto';

export type WorkerTransactionItem = {
  id: number;
  type: string;
  direction: 'DEBIT' | 'CREDIT';
  currency: 'UZS' | 'USD' | 'CARD';
  amount: number;
  transactionDate: string;
  referenceType: string | null;
  referenceId: number | null;
  notes: string | null;
};

export async function getWorkerAktSverkaTransactions(params: {
  dataSource: DataSource;
  employeeId: number;
  query: WorkerAktSverkaTransactionsQueryDto;
}): Promise<WorkerTransactionItem[]> {
  const { dataSource, employeeId, query } = params;
  const sqlParams: Array<number | string> = [employeeId];
  const where: string[] = [
    `fa.owner_type = 'employee'`,
    `fa.owner_id = $1`,
    `fa."isActive" = true`,
    `ft."isActive" = true`,
  ];

  if (query.dateFrom) {
    sqlParams.push(`${query.dateFrom}T00:00:00.000Z`);
    where.push(`ft.transaction_date >= $${sqlParams.length}`);
  }
  if (query.dateTo) {
    sqlParams.push(`${query.dateTo}T23:59:59.999Z`);
    where.push(`ft.transaction_date <= $${sqlParams.length}`);
  }

  const rows = await dataSource.manager.query<
    Array<{
      id: number | string;
      type: string;
      direction: string;
      currency: string;
      amount: string | number;
      transactionDate: string;
      referenceType: string | null;
      referenceId: number | string | null;
      notes: string | null;
    }>
  >(
    `
      SELECT
        ft.id, ft.type, ft.direction, ft.currency, ft.amount,
        ft.transaction_date AS "transactionDate",
        ft.reference_type AS "referenceType",
        ft.reference_id AS "referenceId",
        ft.notes
      FROM financial_transaction ft
      JOIN financial_account fa ON fa.id = ft.financial_account_id
      WHERE ${where.join(' AND ')}
      ORDER BY ft.transaction_date ASC, ft.id ASC
      `,
    sqlParams,
  );

  return rows.map((row) => ({
    id: Number(row.id),
    type: String(row.type ?? ''),
    direction:
      String(row.direction ?? '').toUpperCase() === 'CREDIT'
        ? 'CREDIT'
        : 'DEBIT',
    currency:
      String(row.currency ?? '').toUpperCase() === 'USD'
        ? 'USD'
        : String(row.currency ?? '').toUpperCase() === 'CARD'
          ? 'CARD'
          : 'UZS',
    amount: Number(row.amount ?? 0),
    transactionDate: String(row.transactionDate ?? ''),
    referenceType: row.referenceType ? String(row.referenceType) : null,
    referenceId: row.referenceId == null ? null : Number(row.referenceId),
    notes: row.notes ? String(row.notes) : null,
  }));
}
