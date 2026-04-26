import { BadRequestException } from '@nestjs/common';
import type { DataSource, QueryRunner } from 'typeorm';
import { User } from '@common/entities/user.entity';
import type { EmployeeAdvancePayment } from '../entities/employee-advance-payment.entity';
import type { AdvancePaymentResponseDto } from '../dto/advance-payment-response.dto';
import {
  getFirstNumericId,
  normalizeEntryType,
  toMoneyFromUnknown,
} from './advance-payment.types';

export async function getActiveEmployeeById(params: {
  dataSource: DataSource;
  employeeId: number;
}): Promise<User | null> {
  const { dataSource, employeeId } = params;
  const rows = await dataSource.manager.query<
    Array<{
      id: number | string;
      username: string;
      name: string | null;
      surname: string | null;
      monthlySalary: string | number | null;
    }>
  >(
    `
      SELECT
        u.id,
        u.username,
        u.name,
        u.surname,
        u.monthly_salary AS "monthlySalary"
      FROM "user" u
      WHERE u.id = $1
        AND u."isActive" = true
        AND u.employment_status = 'active'
      LIMIT 1
      `,
    [employeeId],
  );
  const row = rows[0];
  if (!row) return null;

  return {
    id: Number(row.id),
    username: row.username,
    name: row.name,
    surname: row.surname,
    monthlySalary: row.monthlySalary == null ? null : String(row.monthlySalary),
  } as User;
}

export async function ensureEmployeeFinancialAccountId(params: {
  employeeId: number;
  queryRunner: QueryRunner;
}): Promise<number> {
  const { employeeId, queryRunner } = params;
  const rows: unknown = await queryRunner.query(
    `
      SELECT id
      FROM financial_account
      WHERE owner_type = 'employee'
        AND owner_id = $1
        AND "isActive" = true
      ORDER BY id DESC
      LIMIT 1
      `,
    [employeeId],
  );
  const id = getFirstNumericId(rows);
  if (id > 0) return id;

  try {
    const inserted: unknown = await queryRunner.query(
      `
        INSERT INTO financial_account
          (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
        VALUES
          ('employee', $1, 'Auto-created for employee akt-sverka', true, NOW(), NOW())
        RETURNING id
        `,
      [employeeId],
    );
    const insertedId = getFirstNumericId(inserted);
    if (insertedId > 0) return insertedId;
  } catch (error: unknown) {
    const codeValue =
      typeof error === 'object' && error !== null && 'code' in error
        ? (error as { code?: unknown }).code
        : undefined;
    const code = typeof codeValue === 'string' ? codeValue : '';
    if (code !== '23505') throw error;
  }

  const fallbackRows: unknown = await queryRunner.query(
    `
      SELECT id
      FROM financial_account
      WHERE owner_type = 'employee'
        AND owner_id = $1
        AND "isActive" = true
      ORDER BY id DESC
      LIMIT 1
      `,
    [employeeId],
  );
  const fallbackId = getFirstNumericId(fallbackRows);
  if (fallbackId > 0) return fallbackId;

  throw new BadRequestException(
    'Hodim uchun financial_account yaratib bo‘lmadi',
  );
}

export function toAdvancePaymentResponse(
  entity: EmployeeAdvancePayment,
  employeeArg?: User,
): AdvancePaymentResponseDto {
  const employee = employeeArg ?? entity.employee ?? null;
  const employeeName = [employee?.name, employee?.surname]
    .map((item) => String(item ?? '').trim())
    .filter(Boolean)
    .join(' ');

  return {
    id: entity.id,
    employeeId: Number(entity.employeeId),
    employeeName: employeeName || employee?.username || `#${entity.employeeId}`,
    amount: toMoneyFromUnknown(entity.amount),
    paymentType: entity.paymentType,
    entryType: normalizeEntryType(entity.entryType),
    monthlySalarySnapshot: toMoneyFromUnknown(entity.monthlySalarySnapshot),
    remainingSalarySnapshot: toMoneyFromUnknown(entity.remainingSalarySnapshot),
    paymentDate: entity.paymentDate.toISOString(),
    paidByUser: entity.paidByUser ?? null,
    note: entity.note ?? null,
    financialTransactionId: entity.financialTransactionId ?? null,
  };
}
