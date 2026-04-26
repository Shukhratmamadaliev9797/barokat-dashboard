import { BadRequestException } from '@nestjs/common';
import type { DataSource, QueryRunner } from 'typeorm';
import {
  mapCycleRow,
  type SalaryCycleDbRow,
  type SalaryCycleRow,
  toMoneyFromUnknown,
  toRowArray,
} from './advance-payment.types';

export async function ensureSalaryCycle(params: {
  dataSource: DataSource;
  employeeId: number;
  targetDate: Date;
  monthlySalary: number;
  queryRunner?: QueryRunner;
}): Promise<SalaryCycleRow> {
  const { dataSource, employeeId, targetDate, monthlySalary, queryRunner } =
    params;
  const executor = queryRunner ?? dataSource.manager;
  const year = targetDate.getUTCFullYear();
  const month = targetDate.getUTCMonth() + 1;

  const existingRowsRaw: unknown = await executor.query(
    `
      SELECT
        c.id,
        c.employee_id AS "employeeId",
        c.year,
        c.month,
        c.base_salary AS "baseSalary",
        c.advance_paid_total AS "advancePaidTotal",
        c.salary_paid_total AS "salaryPaidTotal",
        c.remaining_amount AS "remainingAmount"
      FROM employee_salary_cycle c
      WHERE c.employee_id = $1
        AND c.year = $2
        AND c.month = $3
        AND c."isActive" = true
      LIMIT 1
      `,
    [employeeId, year, month],
  );
  const existingRows = toRowArray<SalaryCycleDbRow>(existingRowsRaw);
  if (existingRows[0]) return mapCycleRow(existingRows[0]);

  const monthStart = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
  const monthEnd = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999));

  const advanceRowsRaw: unknown = await executor.query(
    `
        SELECT
          COALESCE(
            SUM(
              CASE
                WHEN entry_type = 'salary' THEN 0
                ELSE amount
              END
            ),
            0
          ) AS total
        FROM employee_advance_payment
        WHERE "isActive" = true
          AND employee_id = $1
          AND payment_date >= $2
          AND payment_date <= $3
        `,
    [employeeId, monthStart.toISOString(), monthEnd.toISOString()],
  );
  const salaryRowsRaw: unknown = await executor.query(
    `
        SELECT
          COALESCE(
            (
              SELECT SUM(eap.amount)
              FROM employee_advance_payment eap
              WHERE eap."isActive" = true
                AND eap.employee_id = $1
                AND eap.entry_type = 'salary'
                AND eap.payment_date >= $2
                AND eap.payment_date <= $3
            ),
            0
          ) +
          COALESCE(
            (
              SELECT SUM(spl.amount)
              FROM salary_payment_line spl
              JOIN salary_payment sp ON sp.id = spl.salary_payment_id
              WHERE spl."isActive" = true
                AND sp."isActive" = true
                AND spl.employee_id = $1
                AND sp.paid_at >= $2
                AND sp.paid_at <= $3
            ),
            0
          ) AS total
        `,
    [employeeId, monthStart.toISOString(), monthEnd.toISOString()],
  );
  const advanceRows = toRowArray<{ total: string | number }>(advanceRowsRaw);
  const salaryRows = toRowArray<{ total: string | number }>(salaryRowsRaw);

  const advancePaidTotal = toMoneyFromUnknown(advanceRows[0]?.total ?? 0);
  const salaryPaidTotal = toMoneyFromUnknown(salaryRows[0]?.total ?? 0);
  const remainingAmount = Number(
    Math.max(monthlySalary - advancePaidTotal - salaryPaidTotal, 0).toFixed(2),
  );

  const insertedRowsRaw: unknown = await executor.query(
    `
      INSERT INTO employee_salary_cycle
        ("createdAt", "updatedAt", "isActive", employee_id, year, month, base_salary,
         advance_paid_total, salary_paid_total, remaining_amount)
      VALUES
        (NOW(), NOW(), true, $1, $2, $3, $4, $5, $6, $7)
      RETURNING
        id,
        employee_id AS "employeeId",
        year,
        month,
        base_salary AS "baseSalary",
        advance_paid_total AS "advancePaidTotal",
        salary_paid_total AS "salaryPaidTotal",
        remaining_amount AS "remainingAmount"
      `,
    [
      employeeId,
      year,
      month,
      monthlySalary.toFixed(2),
      advancePaidTotal.toFixed(2),
      salaryPaidTotal.toFixed(2),
      remainingAmount.toFixed(2),
    ],
  );
  const insertedRows = toRowArray<SalaryCycleDbRow>(insertedRowsRaw);
  return mapCycleRow(insertedRows[0]);
}

export async function backfillEmployeeCycles(params: {
  dataSource: DataSource;
  employeeId: number;
  monthlySalary: number;
}): Promise<void> {
  const { dataSource, employeeId, monthlySalary } = params;
  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const currentMonth = now.getUTCMonth() + 1;
  const periodsRaw: unknown = await dataSource.manager.query(
    `
      SELECT DISTINCT year, month
      FROM (
        SELECT EXTRACT(YEAR FROM eap.payment_date)::int AS year, EXTRACT(MONTH FROM eap.payment_date)::int AS month
        FROM employee_advance_payment eap
        WHERE eap."isActive" = true AND eap.employee_id = $1
        UNION
        SELECT EXTRACT(YEAR FROM sp.paid_at)::int AS year, EXTRACT(MONTH FROM sp.paid_at)::int AS month
        FROM salary_payment_line spl
        JOIN salary_payment sp ON sp.id = spl.salary_payment_id
        WHERE spl."isActive" = true AND sp."isActive" = true AND spl.employee_id = $1
        UNION
        SELECT $2::int AS year, $3::int AS month
      ) src
      WHERE month BETWEEN 1 AND 12
      ORDER BY year DESC, month DESC
      `,
    [employeeId, currentYear, currentMonth],
  );
  const periods = toRowArray<{ year: number | string; month: number | string }>(
    periodsRaw,
  );
  for (const period of periods) {
    const year = Number(period.year);
    const month = Number(period.month);
    if (
      !Number.isInteger(year) ||
      !Number.isInteger(month) ||
      month < 1 ||
      month > 12
    )
      continue;
    await ensureSalaryCycle({
      dataSource,
      employeeId,
      targetDate: new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0)),
      monthlySalary,
    });
  }
}
