import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource, Repository } from 'typeorm';
import type { EmployeeAdvancePayment } from '../entities/employee-advance-payment.entity';
import type { CreateAdvancePaymentDto } from '../dto/create-advance-payment.dto';
import type { AdvancePaymentResponseDto } from '../dto/advance-payment-response.dto';
import { ensureSalaryCycle } from './advance-payment-cycle.helper';
import {
  ensureEmployeeFinancialAccountId,
  getActiveEmployeeById,
  toAdvancePaymentResponse,
} from './advance-payment-employee.helper';
import {
  normalizeString,
  toMoney,
  toMoneyFromUnknown,
} from './advance-payment.types';

export async function createAdvancePayment(params: {
  dataSource: DataSource;
  advancePaymentRepo: Repository<EmployeeAdvancePayment>;
  dto: CreateAdvancePaymentDto;
}): Promise<AdvancePaymentResponseDto> {
  const { dataSource, advancePaymentRepo, dto } = params;
  const employeeId = Number(dto.employeeId);
  if (!Number.isInteger(employeeId) || employeeId <= 0) {
    throw new BadRequestException('employeeId musbat integer bo‘lishi shart');
  }
  const employee = await getActiveEmployeeById({ dataSource, employeeId });
  if (!employee) throw new NotFoundException('Hodim topilmadi');

  const amount = toMoney(dto.amount);
  if (amount <= 0)
    throw new BadRequestException('amount 0 dan katta bo‘lishi shart');
  const paymentDate = dto.paymentDate ? new Date(dto.paymentDate) : new Date();
  if (Number.isNaN(paymentDate.getTime())) {
    throw new BadRequestException('paymentDate noto‘g‘ri formatda');
  }

  const paymentType = dto.paymentType ?? 'som';
  const entryType = dto.entryType ?? 'advance';
  const monthlySalary = toMoneyFromUnknown(employee.monthlySalary);
  const cycleSummary = await ensureSalaryCycle({
    dataSource,
    employeeId,
    targetDate: paymentDate,
    monthlySalary,
  });
  const summary = {
    monthlySalary: toMoneyFromUnknown(cycleSummary.baseSalary),
    advancePaid: toMoneyFromUnknown(cycleSummary.advancePaidTotal),
    salaryPaid: toMoneyFromUnknown(cycleSummary.salaryPaidTotal),
    remainingSalary: toMoneyFromUnknown(cycleSummary.remainingAmount),
  };

  const remainingAfterPayment = Number(
    Math.max(summary.remainingSalary - amount, 0).toFixed(2),
  );
  const isFirstPaymentInCycle =
    summary.advancePaid <= 0 && summary.salaryPaid <= 0;
  const currency = paymentType === 'dollar' ? 'USD' : 'UZS';
  const paymentMethod =
    paymentType === 'otkazma'
      ? 'CARD'
      : paymentType === 'dollar'
        ? 'CASH_USD'
        : 'CASH_UZS';
  const exchangeRate = 1;
  const amountInUzs = paymentType === 'dollar' ? amount * exchangeRate : amount;

  const queryRunner = dataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const cycle = await ensureSalaryCycle({
      dataSource,
      employeeId,
      targetDate: paymentDate,
      monthlySalary,
      queryRunner,
    });
    const financialAccountId = await ensureEmployeeFinancialAccountId({
      employeeId,
      queryRunner,
    });
    const referenceType =
      entryType === 'salary' ? 'employee_salary_payment' : 'employee_advance';
    const baseNote =
      normalizeString(dto.note) ??
      (entryType === 'salary' ? "Oylik to'lovi" : "Avans to'lovi");

    const insertedTx = (await queryRunner.query(
      `
        INSERT INTO financial_transaction
          (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
           payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
           "isActive", "createdAt", "updatedAt")
        VALUES
          ($1, 'ADJUSTMENT', 'CREDIT', $2, $3, $4, $5,
           $6, NULL, $7, NULL, $8, $9, true, NOW(), NOW())
        RETURNING id
        `,
      [
        financialAccountId,
        amount.toFixed(2),
        currency,
        exchangeRate.toFixed(4),
        amountInUzs.toFixed(2),
        paymentMethod,
        referenceType,
        paymentDate.toISOString(),
        baseNote,
      ],
    )) as Array<{ id: number | string }>;
    const financialTransactionId = Number(insertedTx?.[0]?.id ?? 0);
    if (
      !Number.isInteger(financialTransactionId) ||
      financialTransactionId <= 0
    ) {
      throw new BadRequestException('financial_transaction yaratib bo‘lmadi');
    }

    const accrualAmount =
      entryType === 'advance' ? remainingAfterPayment : summary.remainingSalary;
    if (isFirstPaymentInCycle && accrualAmount > 0) {
      const monthStart = new Date(
        Date.UTC(
          paymentDate.getUTCFullYear(),
          paymentDate.getUTCMonth(),
          1,
          0,
          0,
          0,
          0,
        ),
      );
      const monthEnd = new Date(
        Date.UTC(
          paymentDate.getUTCFullYear(),
          paymentDate.getUTCMonth() + 1,
          0,
          23,
          59,
          59,
          999,
        ),
      );
      // Keep salary-accrual posting idempotent for month-level edit flows.
      await queryRunner.query(
        `
          DELETE FROM financial_transaction
          WHERE financial_account_id = $1
            AND "isActive" = true
            AND type = 'ADJUSTMENT'
            AND direction = 'DEBIT'
            AND transaction_date >= $2
            AND transaction_date <= $3
            AND LOWER(COALESCE(notes, '')) LIKE 'oylik hisoblash:%'
        `,
        [financialAccountId, monthStart.toISOString(), monthEnd.toISOString()],
      );
      await queryRunner.query(
        `
          INSERT INTO financial_transaction
            (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
             payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
             "isActive", "createdAt", "updatedAt")
          VALUES
            ($1, 'ADJUSTMENT', 'DEBIT', $2, 'UZS', 1, $2,
             NULL, NULL, NULL, NULL, $3, $4, true, NOW(), NOW())
          `,
        [
          financialAccountId,
          accrualAmount.toFixed(2),
          paymentDate.toISOString(),
          `Oylik hisoblash: qolgan summa ${accrualAmount.toFixed(2)}`,
        ],
      );
    }

    const saved = await queryRunner.manager.save(
      advancePaymentRepo.create({
        employeeId,
        paymentDate,
        paymentType,
        entryType,
        amount: amount.toFixed(2),
        monthlySalarySnapshot: summary.monthlySalary.toFixed(2),
        remainingSalarySnapshot: remainingAfterPayment.toFixed(2),
        paidByUser: normalizeString(dto.paidByUser),
        note: baseNote,
        financialAccountId,
        financialTransactionId,
      }),
    );

    await queryRunner.query(
      `
        UPDATE employee_salary_cycle
        SET
          advance_paid_total = CASE WHEN $2 = 'advance' THEN ROUND((advance_paid_total + $3)::numeric, 2) ELSE advance_paid_total END,
          salary_paid_total = CASE WHEN $2 = 'salary' THEN ROUND((salary_paid_total + $3)::numeric, 2) ELSE salary_paid_total END,
          remaining_amount = ROUND(
            GREATEST(base_salary - (CASE WHEN $2 = 'advance' THEN advance_paid_total + $3 ELSE advance_paid_total END) -
                              (CASE WHEN $2 = 'salary' THEN salary_paid_total + $3 ELSE salary_paid_total END), 0)::numeric, 2
          ),
          "updatedAt" = NOW()
        WHERE id = $1
        `,
      [cycle.id, entryType, amount.toFixed(2)],
    );
    await queryRunner.query(
      `UPDATE financial_transaction SET reference_id = $1, "updatedAt" = NOW() WHERE id = $2`,
      [saved.id, financialTransactionId],
    );
    await queryRunner.commitTransaction();
    return toAdvancePaymentResponse(saved, employee);
  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
}
