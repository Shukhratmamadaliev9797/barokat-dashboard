import { PaginationResult } from '@common/utils/pagination.util';
import type { DataSource } from 'typeorm';
import type { WorkerAktSverkaWorkersQueryDto } from '../dto/worker-akt-sverka-workers-query.dto';
import {
  mapWorkerAggRow,
  type WorkerListItem,
} from './worker-akt-sverka.worker.helper';

export async function listWorkerAktSverkaWorkers(params: {
  dataSource: DataSource;
  query: WorkerAktSverkaWorkersQueryDto;
}): Promise<PaginationResult<WorkerListItem>> {
  const { dataSource, query } = params;
  const page = Math.max(1, Number(query.page ?? 1));
  const take = Math.min(200, Math.max(1, Number(query.take ?? 20)));
  const skip = (page - 1) * take;
  const q = String(query.q ?? '').trim();

  const sqlParams: Array<string | number> = [];
  const where: string[] = [
    `u."isActive" = true`,
    `u.employment_status = 'active'`,
    `NOT EXISTS (SELECT 1 FROM user_branch ub WHERE ub.user_id = u.id AND ub."isActive" = true)`,
  ];

  if (q) {
    sqlParams.push(`%${q}%`);
    const idx = sqlParams.length;
    where.push(
      `(u.username ILIKE $${idx} OR COALESCE(u.name, '') ILIKE $${idx} OR COALESCE(u.surname, '') ILIKE $${idx} OR COALESCE(u.phone_number, '') ILIKE $${idx})`,
    );
  }

  const countRows = await dataSource.manager.query<
    Array<{ count: string | number }>
  >(
    `SELECT COUNT(*) AS count FROM "user" u WHERE ${where.join(' AND ')}`,
    sqlParams,
  );
  const count = Number(countRows[0]?.count ?? 0) || 0;

  const listParams = [...sqlParams, take, skip];
  const rows = await dataSource.manager.query<
    Array<{
      id: number | string;
      username: string;
      name: string | null;
      surname: string | null;
      phoneNumber: string | null;
      monthlySalary: string | number | null;
      uzsDebit: string | number;
      uzsCredit: string | number;
      usdDebit: string | number;
      usdCredit: string | number;
    }>
  >(
    `
      SELECT
        u.id, u.username, u.name, u.surname, u.phone_number AS "phoneNumber",
        u.monthly_salary AS "monthlySalary",
        COALESCE(SUM(CASE WHEN ft.currency <> 'USD' AND ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS "uzsDebit",
        COALESCE(SUM(CASE WHEN ft.currency <> 'USD' AND ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS "uzsCredit",
        COALESCE(SUM(CASE WHEN ft.currency = 'USD' AND ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS "usdDebit",
        COALESCE(SUM(CASE WHEN ft.currency = 'USD' AND ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS "usdCredit"
      FROM "user" u
      LEFT JOIN financial_account fa ON fa.owner_type = 'employee' AND fa.owner_id = u.id AND fa."isActive" = true
      LEFT JOIN financial_transaction ft ON ft.financial_account_id = fa.id AND ft."isActive" = true
      WHERE ${where.join(' AND ')}
      GROUP BY u.id
      ORDER BY u."createdAt" DESC, u.id DESC
      LIMIT $${listParams.length - 1}
      OFFSET $${listParams.length}
      `,
    listParams,
  );

  return {
    count,
    totalPages: Math.ceil(count / take),
    page,
    take,
    results: rows.map((row) => mapWorkerAggRow(row)),
  };
}
