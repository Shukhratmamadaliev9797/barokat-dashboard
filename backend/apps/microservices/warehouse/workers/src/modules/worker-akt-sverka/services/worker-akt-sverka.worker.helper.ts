import type { DataSource } from 'typeorm';

export type WorkerListItem = {
  id: number;
  name: string;
  phoneNumber: string | null;
  monthlySalary: number;
  uzsBalance: number;
  usdBalance: number;
};

type WorkerAggRow = {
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
};

export async function findWorkerAktSverkaById(params: {
  dataSource: DataSource;
  employeeId: number;
}): Promise<WorkerListItem | null> {
  const { dataSource, employeeId } = params;
  const rows = await dataSource.manager.query<WorkerAggRow[]>(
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
      WHERE u.id = $1
        AND u."isActive" = true
        AND u.employment_status = 'active'
        AND NOT EXISTS (SELECT 1 FROM user_branch ub WHERE ub.user_id = u.id AND ub."isActive" = true)
      GROUP BY u.id
      LIMIT 1
      `,
    [employeeId],
  );
  const row = rows[0];
  if (!row) return null;
  return mapWorkerAggRow(row);
}

export function mapWorkerAggRow(row: WorkerAggRow): WorkerListItem {
  const fullName = [row.name, row.surname]
    .map((item) => String(item ?? '').trim())
    .filter(Boolean)
    .join(' ');
  const uzsDebit = Number(row.uzsDebit ?? 0);
  const uzsCredit = Number(row.uzsCredit ?? 0);
  const usdDebit = Number(row.usdDebit ?? 0);
  const usdCredit = Number(row.usdCredit ?? 0);
  return {
    id: Number(row.id),
    name: fullName || row.username || `#${row.id}`,
    phoneNumber: row.phoneNumber ?? null,
    monthlySalary: Number(row.monthlySalary ?? 0),
    uzsBalance: Number((uzsDebit - uzsCredit).toFixed(2)),
    usdBalance: Number((usdDebit - usdCredit).toFixed(2)),
  };
}
