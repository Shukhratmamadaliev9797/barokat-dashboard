import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';

type AdvancePaymentDeleteRow = {
  id: number | string;
  employeeId: number | string;
  entryType: string;
  amount: string | number;
  paymentDate: string;
  financialTransactionId: number | string | null;
};

export async function deleteAdvancePayment(params: {
  dataSource: DataSource;
  paymentId: number;
}): Promise<void> {
  const { dataSource, paymentId } = params;

  if (!Number.isInteger(paymentId) || paymentId <= 0) {
    throw new BadRequestException('paymentId musbat integer bo‘lishi shart');
  }

  await dataSource.transaction(async (manager) => {
    const rows = (await manager.query(
      `
        SELECT
          id,
          employee_id AS "employeeId",
          entry_type AS "entryType",
          amount,
          payment_date AS "paymentDate",
          financial_transaction_id AS "financialTransactionId"
        FROM employee_advance_payment
        WHERE id = $1
          AND "isActive" = true
        FOR UPDATE
        LIMIT 1
      `,
      [paymentId],
    ));

    if (rows.length === 0) {
      throw new NotFoundException("To'lov topilmadi");
    }

    const row = rows[0];
    const employeeId = Number(row.employeeId ?? 0);
    const amount = Number(row.amount ?? 0);
    const entryType = String(row.entryType ?? '').toLowerCase() === 'salary'
      ? 'salary'
      : 'advance';
    const paymentDate = new Date(String(row.paymentDate));

    if (
      !Number.isInteger(employeeId) ||
      employeeId <= 0 ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      Number.isNaN(paymentDate.getTime())
    ) {
      throw new BadRequestException("To'lov ma'lumotlari noto‘g‘ri");
    }

    const paymentYear = paymentDate.getUTCFullYear();
    const paymentMonth = paymentDate.getUTCMonth() + 1;
    const monthStart = new Date(
      Date.UTC(paymentYear, paymentMonth - 1, 1, 0, 0, 0, 0),
    );
    const monthEnd = new Date(
      Date.UTC(paymentYear, paymentMonth, 0, 23, 59, 59, 999),
    );

    await manager.query(
      `
        UPDATE employee_salary_cycle
        SET
          advance_paid_total = ROUND(
            GREATEST(
              advance_paid_total - CASE WHEN $4 = 'advance' THEN $3::numeric ELSE 0::numeric END,
              0
            )::numeric,
            2
          ),
          salary_paid_total = ROUND(
            GREATEST(
              salary_paid_total - CASE WHEN $4 = 'salary' THEN $3::numeric ELSE 0::numeric END,
              0
            )::numeric,
            2
          ),
          remaining_amount = ROUND(
            GREATEST(
              base_salary
              - GREATEST(advance_paid_total - CASE WHEN $4 = 'advance' THEN $3::numeric ELSE 0::numeric END, 0::numeric)
              - GREATEST(salary_paid_total - CASE WHEN $4 = 'salary' THEN $3::numeric ELSE 0::numeric END, 0::numeric),
              0
            )::numeric,
            2
          ),
          "updatedAt" = NOW()
        WHERE employee_id = $1
          AND year = $2
          AND month = $5
          AND "isActive" = true
      `,
      [employeeId, paymentYear, amount, entryType, paymentMonth],
    );

    const txId = Number(row.financialTransactionId ?? 0);
    let financialAccountId = 0;
    if (Number.isInteger(txId) && txId > 0) {
      const txRows = (await manager.query(
        `
          SELECT financial_account_id AS "financialAccountId"
          FROM financial_transaction
          WHERE id = $1
          LIMIT 1
        `,
        [txId],
      ));
      financialAccountId = Number(txRows?.[0]?.financialAccountId ?? 0);
      await manager.query(`DELETE FROM financial_transaction WHERE id = $1`, [txId]);
    }

    const siblingRows = (await manager.query(
      `
        SELECT COUNT(*)::int AS count
        FROM employee_advance_payment
        WHERE "isActive" = true
          AND employee_id = $1
          AND id <> $2
          AND payment_date >= $3
          AND payment_date <= $4
      `,
      [employeeId, paymentId, monthStart.toISOString(), monthEnd.toISOString()],
    ));
    const sameMonthPaymentCount = Number(siblingRows?.[0]?.count ?? 0);
    if (
      sameMonthPaymentCount <= 0 &&
      Number.isInteger(financialAccountId) &&
      financialAccountId > 0
    ) {
      await manager.query(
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
    }

    const removed = await manager
      .createQueryBuilder()
      .delete()
      .from('employee_advance_payment')
      .where('id = :id', { id: paymentId })
      .execute();

    if (!removed.affected || removed.affected <= 0) {
      throw new NotFoundException("To'lov topilmadi: o'chirish bajarilmadi");
    }
  });
}
