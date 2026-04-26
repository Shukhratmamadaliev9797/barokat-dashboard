import type { DataSource } from 'typeorm';
import { ensureSalaryCycle } from './advance-payment-cycle.helper';

type ActiveEmployeeRow = {
  id: number | string;
  monthlySalary: string | number | null;
};

function toMoney(value: unknown): number {
  const numeric =
    typeof value === 'number'
      ? value
      : typeof value === 'string'
        ? Number(value)
        : NaN;
  if (!Number.isFinite(numeric)) return 0;
  return Number(numeric.toFixed(2));
}

export async function ensureCurrentMonthCycleForEmployee(params: {
  dataSource: DataSource;
  employeeId: number;
  monthlySalary: unknown;
  targetDate?: Date;
}): Promise<void> {
  const { dataSource, employeeId, monthlySalary, targetDate } = params;
  if (!Number.isInteger(employeeId) || employeeId <= 0) return;

  await ensureSalaryCycle({
    dataSource,
    employeeId,
    targetDate: targetDate ?? new Date(),
    monthlySalary: toMoney(monthlySalary),
  });
}

export async function seedCurrentMonthCyclesForAllActiveEmployees(params: {
  dataSource: DataSource;
  targetDate?: Date;
}): Promise<number> {
  const { dataSource, targetDate } = params;
  const rows = (await dataSource.manager.query(
    `
      SELECT
        u.id,
        u.monthly_salary AS "monthlySalary"
      FROM "user" u
      WHERE u."isActive" = true
        AND u.employment_status = 'active'
        AND u.monthly_salary IS NOT NULL
      ORDER BY u.id ASC
    `,
  ));

  const date = targetDate ?? new Date();
  for (const row of rows) {
    const employeeId = Number(row.id ?? 0);
    await ensureCurrentMonthCycleForEmployee({
      dataSource,
      employeeId,
      monthlySalary: row.monthlySalary,
      targetDate: date,
    });
  }

  return rows.length;
}
