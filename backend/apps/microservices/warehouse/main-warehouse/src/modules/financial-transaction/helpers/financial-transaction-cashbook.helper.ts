import type { Repository } from 'typeorm';
import type { FinancialTransaction } from '../entities/financial-transaction.entity';
import { isPgErrorCode, normalizeDateRange, round2 } from './financial-transaction-reporting.helper';

export type CashbookRow = {
  id: number;
  financialAccountId: number;
  branchId: number | null;
  type: string;
  direction: string;
  currency: string;
  paymentMethod: string | null;
  amount: number;
  amountInUzs: number;
  transactionDate: Date;
  referenceType: string | null;
  referenceId: number | null;
  partyName: string | null;
  ownerType: string | null;
  cashFlowAction: string | null;
  notes: string | null;
};

export type CashbookPage = {
  count: number;
  results: CashbookRow[];
  totalPages: number;
  page: number;
  limit: number;
};

export async function getCashbookFromRepo(
  repo: Repository<FinancialTransaction>,
  dateFrom?: string,
  dateTo?: string,
  page = 1,
  limit = 50,
  branchId?: number,
): Promise<CashbookPage> {
  const safePage = Math.max(1, Number(page || 1));
  const safeLimit = Math.min(200, Math.max(1, Number(limit || 50)));
  const offset = (safePage - 1) * safeLimit;
  const [fromDate, toDate] = normalizeDateRange(dateFrom, dateTo);
  const whereParts = [
    'ft."isActive" = true',
    `(
      ft.reference_type NOT IN ('purchase_receipt', 'kirim_document')
      OR ft.type = 'SUPPLIER_PAYMENT'
      OR (
        ft.type = 'ADJUSTMENT'
        AND COALESCE(ft.notes, '') LIKE '%sourceType:SUPPLIER_PAYMENT%'
      )
    )`,
  ];
  const params: Array<number | string> = [];
  if (fromDate) {
    params.push(fromDate.toISOString());
    whereParts.push(`ft.transaction_date >= $${params.length}`);
  }
  if (toDate) {
    params.push(toDate.toISOString());
    whereParts.push(`ft.transaction_date <= $${params.length}`);
  }
  if (branchId != null) {
    params.push(branchId);
    whereParts.push(`ft.branch_id = $${params.length}`);
  }

  const whereSql = whereParts.join(' AND ');
  try {
    const countRows: Array<{ count: string | number }> = await repo.manager.query(
      `SELECT COUNT(*) AS count FROM financial_transaction ft WHERE ${whereSql}`,
      params,
    );
    const count = toInt(countRows[0]?.count ?? 0);
    const listParams = [...params, safeLimit, offset];
    const rows: Array<Record<string, unknown>> = await repo.manager.query(
      `
      SELECT
        ft.id,
        ft.financial_account_id AS "financialAccountId",
        ft.branch_id AS "branchId",
        ft.type,
        ft.direction,
        ft.currency,
        ft.payment_method AS "paymentMethod",
        ft.amount,
        ft.amount_in_uzs AS "amountInUzs",
        ft.transaction_date AS "transactionDate",
        ft.reference_type AS "referenceType",
        ft.reference_id AS "referenceId",
        ft.notes,
        fa.owner_type AS "ownerType",
        cfl.action AS "cashFlowAction",
        COALESCE(
          br.name,
          s.name,
          c.name,
          NULLIF(CONCAT_WS(' ', NULLIF(u.name, ''), NULLIF(u.surname, '')), ''),
          NULLIF(u.username, '')
        ) AS "partyName"
      FROM financial_transaction ft
      LEFT JOIN financial_account fa ON fa.id = ft.financial_account_id
      LEFT JOIN supplier s
        ON fa.owner_type = 'supplier'
       AND s.id = fa.owner_id
       AND s."isActive" = true
      LEFT JOIN branch br
        ON fa.owner_type = 'branch'
       AND br.id = fa.owner_id
       AND br."isActive" = true
      LEFT JOIN client c
        ON fa.owner_type = 'customer'
       AND c.id = fa.owner_id
       AND c."isActive" = true
      LEFT JOIN employee_advance_payment eap
        ON ft.reference_type IN ('employee_advance', 'employee_salary_payment')
       AND ft.reference_id = eap.id
       AND eap."isActive" = true
      LEFT JOIN cash_flow_line cfl
        ON cfl.financial_transaction_id = ft.id
       AND cfl."isActive" = true
      LEFT JOIN "user" u
        ON u.id = eap.employee_id
       AND u."isActive" = true
      WHERE ${whereSql}
      ORDER BY ft.transaction_date DESC, ft.id DESC
      LIMIT $${listParams.length - 1}
      OFFSET $${listParams.length}
      `,
      listParams,
    );
    return {
      count,
      results: rows.map((row) => ({
        id: toInt(row.id),
        financialAccountId: toInt(row.financialAccountId),
        branchId: row.branchId == null ? null : toInt(row.branchId),
        type: toStringValue(row.type),
        direction: toStringValue(row.direction),
        currency: toStringValue(row.currency),
        paymentMethod: toNullableStringValue(row.paymentMethod),
        amount: toMoney(row.amount),
        amountInUzs: toMoney(row.amountInUzs),
        transactionDate:
          row.transactionDate instanceof Date
            ? row.transactionDate
            : new Date(toStringValue(row.transactionDate)),
        referenceType: toNullableStringValue(row.referenceType),
        referenceId: row.referenceId == null ? null : toInt(row.referenceId),
        partyName: toNullableStringValue(row.partyName),
        ownerType: toNullableStringValue(row.ownerType),
        cashFlowAction: toNullableStringValue(row.cashFlowAction),
        notes: toNullableStringValue(row.notes),
      })),
      totalPages: Math.ceil(count / safeLimit) || 1,
      page: safePage,
      limit: safeLimit,
    };
  } catch (error) {
    if (!isPgErrorCode(error, '42P01')) throw error;
    return {
      count: 0,
      results: [],
      totalPages: 1,
      page: safePage,
      limit: safeLimit,
    };
  }
}

function toMoney(value: unknown): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return round2(num);
}

function toInt(value: unknown): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return Math.trunc(num);
}

function toStringValue(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function toNullableStringValue(value: unknown): string | null {
  const normalized = toStringValue(value);
  return normalized === '' ? null : normalized;
}
