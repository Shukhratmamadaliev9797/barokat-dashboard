import { BadRequestException, NotFoundException } from '@nestjs/common';
import { PaginationResult } from '@common/utils/pagination.util';
import type { DataSource } from 'typeorm';
import type { AdvancePaymentListQueryDto } from '../dto/advance-payment-list-query.dto';
import type { AdvancePaymentResponseDto } from '../dto/advance-payment-response.dto';
import {
  backfillEmployeeCycles,
  ensureSalaryCycle,
} from './advance-payment-cycle.helper';
import { getActiveEmployeeById } from './advance-payment-employee.helper';
import {
  normalizeEntryType,
  normalizePaymentType,
  toMoneyFromUnknown,
  type SalaryCycleDbRow,
  toRowArray,
} from './advance-payment.types';

export async function findAdvancePayments(params: {
  dataSource: DataSource;
  query: AdvancePaymentListQueryDto;
}): Promise<PaginationResult<AdvancePaymentResponseDto>> {
  const { dataSource, query } = params;
  const page = Math.max(1, Number(query.page ?? 1));
  const take = Math.min(200, Math.max(1, Number(query.take ?? 20)));
  const skip = (page - 1) * take;
  const sqlParams: Array<string | number> = [];
  const where: string[] = [`p."isActive" = true`, `u."isActive" = true`];

  if (query.employeeId) {
    sqlParams.push(Number(query.employeeId));
    where.push(`p.employee_id = $${sqlParams.length}`);
  }
  if (query.dateFrom) {
    sqlParams.push(query.dateFrom);
    where.push(`p.payment_date >= $${sqlParams.length}`);
  }
  if (query.dateTo) {
    sqlParams.push(query.dateTo);
    where.push(`p.payment_date <= $${sqlParams.length}`);
  }

  const countRows = await dataSource.manager.query<
    Array<{ count: string | number }>
  >(
    `
      SELECT COUNT(*) AS count
      FROM employee_advance_payment p
      JOIN "user" u ON u.id = p.employee_id
      WHERE ${where.join(' AND ')}
      `,
    sqlParams,
  );
  const count = Number(countRows[0]?.count ?? 0) || 0;

  const listParams = [...sqlParams, take, skip];
  const rows = await dataSource.manager.query<
    Array<{
      id: number | string;
      employeeId: number | string;
      employeeName: string | null;
      username: string | null;
      paymentType: string;
      entryType: string;
      amount: string | number;
      monthlySalarySnapshot: string | number;
      remainingSalarySnapshot: string | number;
      paymentDate: string;
      paidByUser: string | null;
      note: string | null;
      financialTransactionId: number | string | null;
    }>
  >(
    `
      SELECT
        p.id, p.employee_id AS "employeeId",
        CONCAT_WS(' ', NULLIF(u.name, ''), NULLIF(u.surname, '')) AS "employeeName",
        u.username, p.payment_type AS "paymentType", p.entry_type AS "entryType", p.amount,
        p.monthly_salary_snapshot AS "monthlySalarySnapshot",
        p.remaining_salary_snapshot AS "remainingSalarySnapshot",
        p.payment_date AS "paymentDate", p.paid_by_user AS "paidByUser", p.note,
        p.financial_transaction_id AS "financialTransactionId"
      FROM employee_advance_payment p
      JOIN "user" u ON u.id = p.employee_id
      WHERE ${where.join(' AND ')}
      ORDER BY p.payment_date DESC, p.id DESC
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
    results: rows.map((row) => ({
      id: Number(row.id),
      employeeId: Number(row.employeeId),
      employeeName:
        String(row.employeeName ?? '').trim() ||
        String(row.username ?? '').trim() ||
        `#${row.employeeId}`,
      amount: toMoneyFromUnknown(row.amount),
      paymentType: normalizePaymentType(row.paymentType),
      entryType: normalizeEntryType(row.entryType),
      monthlySalarySnapshot: toMoneyFromUnknown(row.monthlySalarySnapshot),
      remainingSalarySnapshot: toMoneyFromUnknown(row.remainingSalarySnapshot),
      paymentDate: new Date(String(row.paymentDate)).toISOString(),
      paidByUser: row.paidByUser ?? null,
      note: row.note ?? null,
      financialTransactionId:
        row.financialTransactionId == null
          ? null
          : Number(row.financialTransactionId),
    })),
  };
}

export async function getAdvancePaymentCycles(params: {
  dataSource: DataSource;
  employeeId: number;
}): Promise<SalaryCycleDbRow[]> {
  const { dataSource, employeeId } = params;
  if (!Number.isInteger(employeeId) || employeeId <= 0) {
    throw new BadRequestException('employeeId musbat integer bo‘lishi shart');
  }
  const user = await getActiveEmployeeById({ dataSource, employeeId });
  if (!user) throw new NotFoundException('Hodim topilmadi');
  await backfillEmployeeCycles({
    dataSource,
    employeeId,
    monthlySalary: toMoneyFromUnknown(user.monthlySalary),
  });

  const rowsRaw: unknown = await dataSource.manager.query(
    `
      SELECT c.id, c.employee_id AS "employeeId", c.year, c.month, c.base_salary AS "baseSalary",
             c.advance_paid_total AS "advancePaidTotal", c.salary_paid_total AS "salaryPaidTotal",
             c.remaining_amount AS "remainingAmount"
      FROM employee_salary_cycle c
      WHERE c.employee_id = $1 AND c."isActive" = true
      ORDER BY c.year DESC, c.month DESC, c.id DESC
      `,
    [employeeId],
  );
  return toRowArray<SalaryCycleDbRow>(rowsRaw);
}

export async function getAdvancePaymentSummary(params: {
  dataSource: DataSource;
  employeeId: number;
  at?: string;
}) {
  const { dataSource, employeeId, at } = params;
  if (!Number.isInteger(employeeId) || employeeId <= 0) {
    throw new BadRequestException('employeeId musbat integer bo‘lishi shart');
  }
  const targetDate = at ? new Date(at) : new Date();
  if (Number.isNaN(targetDate.getTime())) {
    throw new BadRequestException('at noto‘g‘ri formatda');
  }
  const user = await getActiveEmployeeById({ dataSource, employeeId });
  if (!user) throw new NotFoundException('Hodim topilmadi');
  const cycle = await ensureSalaryCycle({
    dataSource,
    employeeId,
    targetDate,
    monthlySalary: toMoneyFromUnknown(user.monthlySalary),
  });
  return {
    employeeId,
    monthlySalary: toMoneyFromUnknown(cycle.baseSalary),
    advancePaid: toMoneyFromUnknown(cycle.advancePaidTotal),
    salaryPaid: toMoneyFromUnknown(cycle.salaryPaidTotal),
    remainingSalary: toMoneyFromUnknown(cycle.remainingAmount),
  };
}
