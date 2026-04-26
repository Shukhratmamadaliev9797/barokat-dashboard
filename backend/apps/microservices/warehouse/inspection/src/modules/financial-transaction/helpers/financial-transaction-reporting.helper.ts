import { BadRequestException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import type {
  ReconciliationCurrencyRowDto,
  ReconciliationResponseDto,
} from '../dto/reconciliation-response.dto';
import { SUPPORTED_CURRENCIES } from './financial-transaction.enums';
import type { FinancialTransaction } from '../entities/financial-transaction.entity';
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
  notes: string | null;
};
export type CashbookPage = {
  count: number;
  results: CashbookRow[];
  totalPages: number;
  page: number;
  limit: number;
};
type ReconciliationAggregateRow = {
  currency: string;
  debit: string | number;
  debitInUzs: string | number;
  credit: string | number;
  creditInUzs: string | number;
  txCount: string | number;
};
export async function getReconciliationFromRepo(
  repo: Repository<FinancialTransaction>,
  accountId: number,
  dateFrom?: string,
  dateTo?: string,
  branchId?: number,
): Promise<ReconciliationResponseDto> {
  if (!Number.isInteger(accountId) || accountId <= 0) {
    throw new BadRequestException('accountId must be a positive integer');
  }
  const [fromDate, toDate] = normalizeDateRange(dateFrom, dateTo);
  const whereParts = ['ft."isActive" = true', 'ft.financial_account_id = $1'];
  const params: Array<number | string> = [accountId];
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
  let rows: ReconciliationAggregateRow[] = [];
  try {
    rows = await repo.manager.query(
      `       SELECT         ft.currency,         COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,         COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount_in_uzs ELSE 0 END), 0) AS "debitInUzs",         COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit,         COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount_in_uzs ELSE 0 END), 0) AS "creditInUzs",         COUNT(*) AS "txCount"       FROM financial_transaction ft       WHERE ${whereParts.join(' AND ')}       GROUP BY ft.currency       `,
      params,
    );
  } catch (error) {
    if (!isPgErrorCode(error, '42P01')) throw error;
    rows = [];
  }
  const byCurrency = new Map<string, ReconciliationAggregateRow>();
  for (const row of rows) {
    byCurrency.set(String(row.currency).toUpperCase(), row);
  }
  const resultRows: ReconciliationCurrencyRowDto[] = SUPPORTED_CURRENCIES.map(
    (currency) => {
      const row = byCurrency.get(currency);
      const debit = toMoney(row?.debit ?? 0);
      const credit = toMoney(row?.credit ?? 0);
      return {
        currency,
        debit,
        debitInUzs: toMoney(row?.debitInUzs ?? 0),
        credit,
        creditInUzs: toMoney(row?.creditInUzs ?? 0),
        balance: round2(debit - credit),
        txCount: toInt(row?.txCount ?? 0),
      };
    },
  );
  return {
    accountId,
    dateFrom: dateFrom ?? null,
    dateTo: dateTo ?? null,
    rows: resultRows,
  };
}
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
    "ft.payment_method IN ('CASH_UZS', 'CASH_USD')",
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
    const countRows: Array<{ count: string | number }> =
      await repo.manager.query(
        `SELECT COUNT(*) AS count FROM financial_transaction ft WHERE ${whereSql}`,
        params,
      );
    const count = toInt(countRows[0]?.count ?? 0);
    const listParams = [...params, safeLimit, offset];
    const rows: Array<Record<string, unknown>> = await repo.manager.query(
      `       SELECT         ft.id,         ft.financial_account_id AS "financialAccountId",         ft.branch_id AS "branchId",         ft.type,         ft.direction,         ft.currency,         ft.payment_method AS "paymentMethod",         ft.amount,         ft.amount_in_uzs AS "amountInUzs",         ft.transaction_date AS "transactionDate",         ft.reference_type AS "referenceType",         ft.reference_id AS "referenceId",         ft.notes,         fa.owner_type AS "ownerType",         COALESCE(s.name, c.name) AS "partyName"       FROM financial_transaction ft       LEFT JOIN financial_account fa ON fa.id = ft.financial_account_id       LEFT JOIN supplier s         ON fa.owner_type = 'supplier'        AND s.id = fa.owner_id        AND s."isActive" = true       LEFT JOIN client c         ON fa.owner_type = 'customer'        AND c.id = fa.owner_id        AND c."isActive" = true       WHERE ${whereSql}       ORDER BY ft.transaction_date DESC, ft.id DESC       LIMIT $${listParams.length - 1}       OFFSET $${listParams.length}       `,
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
export function normalizeDateRange(
  dateFrom?: string,
  dateTo?: string,
): [Date | undefined, Date | undefined] {
  let fromDate = parseYmdBoundary(dateFrom, 'start');
  let toDate = parseYmdBoundary(dateTo, 'end');
  if (fromDate && toDate && fromDate > toDate) {
    const tmp = fromDate;
    fromDate = toDate;
    toDate = tmp;
  }
  return [fromDate, toDate];
}
function parseYmdBoundary(
  ymd: string | undefined,
  boundary: 'start' | 'end',
): Date | undefined {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return undefined;
  const [y, m, d] = ymd.split('-').map(Number);
  if (boundary === 'start') return new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
  return new Date(Date.UTC(y, m - 1, d, 23, 59, 59, 999));
}
export function isPgErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: string }).code === code
  );
}
export function round2(value: number): number {
  return Number(value.toFixed(2));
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
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  return '';
}
function toNullableStringValue(value: unknown): string | null {
  const normalized = toStringValue(value);
  return normalized === '' ? null : normalized;
}
