import type { Repository } from 'typeorm';
import { FinancialTransactionQueryDto } from '../../dto/financial-transaction-query.dto';
import { FinancialTransaction } from '../../entities/financial-transaction.entity';
import {
  isPgErrorCode,
  normalizeDateRange,
} from '../../helpers/financial-transaction-reporting.helper';
import { FinancialTransactionLedgerPage } from './financial-transaction.types';

export async function getFinancialTransactionLedger(
  repo: Repository<FinancialTransaction>,
  query: FinancialTransactionQueryDto,
): Promise<FinancialTransactionLedgerPage> {
  const page = Math.max(1, Number(query.page ?? 1));
  const limit = Math.min(200, Math.max(1, Number(query.limit ?? 20)));
  const skip = (page - 1) * limit;
  const [fromDate, toDate] = normalizeDateRange(query.dateFrom, query.dateTo);

  try {
    const qb = repo.createQueryBuilder('ft').where('ft."isActive" = true');

    if (query.financialAccountId) {
      qb.andWhere('ft.financial_account_id = :financialAccountId', {
        financialAccountId: query.financialAccountId,
      });
    }
    if (query.type) qb.andWhere('ft.type = :type', { type: query.type });
    if (query.currency)
      qb.andWhere('ft.currency = :currency', { currency: query.currency });
    if (query.branchId)
      qb.andWhere('ft.branch_id = :branchId', { branchId: query.branchId });
    if (fromDate) {
      qb.andWhere('ft.transaction_date >= :fromDate', {
        fromDate: fromDate.toISOString(),
      });
    }
    if (toDate) {
      qb.andWhere('ft.transaction_date <= :toDate', {
        toDate: toDate.toISOString(),
      });
    }

    qb.orderBy('ft.transaction_date', 'DESC')
      .addOrderBy('ft.id', 'DESC')
      .skip(skip)
      .take(limit);
    const [results, count] = await qb.getManyAndCount();

    return {
      count,
      results,
      totalPages: Math.ceil(count / limit) || 1,
      page,
      limit,
    };
  } catch (error) {
    if (!isPgErrorCode(error, '42P01')) throw error;
    return { count: 0, results: [], totalPages: 1, page, limit };
  }
}
