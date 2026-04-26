import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { QueryRunner, Repository } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { ReconciliationResponseDto } from '../dto/reconciliation-response.dto';
import { CreateFinancialTransactionDto } from '../dto/create-financial-transaction.dto';
import { FinancialTransactionQueryDto } from '../dto/financial-transaction-query.dto';
import { FinancialTransaction } from '../entities/financial-transaction.entity';
import {
  getReconciliationFromRepo,
  getCashbookFromRepo,
  isPgErrorCode,
  normalizeDateRange,
  type CashbookPage,
} from '../helpers/financial-transaction-reporting.helper';
import {
  normalizeFinancialTransactionCreateDto,
  type NormalizedFinancialTransactionCreate,
} from '../helpers/financial-transaction-normalize-create.helper';
export type {
  CashbookPage,
  CashbookRow,
} from '../helpers/financial-transaction-reporting.helper';
export type FinancialTransactionLedgerPage = {
  count: number;
  results: FinancialTransaction[];
  totalPages: number;
  page: number;
  limit: number;
};
@Injectable()
export class FinancialTransactionService {
  constructor(
    @InjectRepository(FinancialTransaction)
    private readonly repo: Repository<FinancialTransaction>,
    private readonly financialAccountService: FinancialAccountService,
  ) {}
  async createEntry(
    dto: CreateFinancialTransactionDto,
    qr?: QueryRunner,
  ): Promise<FinancialTransaction> {
    const normalized = await this.normalizeCreateDto(dto, qr);
    const targetRepo =
      qr?.manager.getRepository(FinancialTransaction) ?? this.repo;
    const entity = targetRepo.create({
      financialAccountId: normalized.financialAccountId,
      type: normalized.type,
      direction: normalized.direction,
      amount: fixed2(normalized.amount),
      currency: normalized.currency,
      exchangeRate: fixed4(normalized.exchangeRate),
      amountInUzs: fixed2(normalized.amountInUzs),
      paymentMethod: normalized.paymentMethod,
      referenceId: normalized.referenceId,
      referenceType: normalized.referenceType,
      branchId: normalized.branchId,
      transactionDate: normalized.transactionDate,
      notes: normalized.notes,
    });
    const saved = await targetRepo.save(entity);
    await this.financialAccountService.invalidateBalanceCache(
      saved.financialAccountId,
    );
    return saved;
  }
  async getLedger(
    query: FinancialTransactionQueryDto,
  ): Promise<FinancialTransactionLedgerPage> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(200, Math.max(1, Number(query.limit ?? 20)));
    const skip = (page - 1) * limit;
    const [fromDate, toDate] = normalizeDateRange(query.dateFrom, query.dateTo);
    try {
      const qb = this.repo
        .createQueryBuilder('ft')
        .where('ft."isActive" = true');
      if (query.financialAccountId) {
        qb.andWhere('ft.financial_account_id = :financialAccountId', {
          financialAccountId: query.financialAccountId,
        });
      }
      if (query.type) {
        qb.andWhere('ft.type = :type', { type: query.type });
      }
      if (query.currency) {
        qb.andWhere('ft.currency = :currency', { currency: query.currency });
      }
      if (query.branchId) {
        qb.andWhere('ft.branch_id = :branchId', { branchId: query.branchId });
      }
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
  async getReconciliation(
    accountId: number,
    dateFrom?: string,
    dateTo?: string,
    branchId?: number,
  ): Promise<ReconciliationResponseDto> {
    return getReconciliationFromRepo(
      this.repo,
      accountId,
      dateFrom,
      dateTo,
      branchId,
    );
  }
  async getCashbook(
    dateFrom?: string,
    dateTo?: string,
    page = 1,
    limit = 50,
    branchId?: number,
  ): Promise<CashbookPage> {
    return getCashbookFromRepo(
      this.repo,
      dateFrom,
      dateTo,
      page,
      limit,
      branchId,
    );
  }
  private async normalizeCreateDto(
    dto: CreateFinancialTransactionDto,
    qr?: QueryRunner,
  ): Promise<NormalizedFinancialTransactionCreate> {
    return normalizeFinancialTransactionCreateDto({
      dto,
      qr,
      manager: qr?.manager ?? this.repo.manager,
      financialAccountService: this.financialAccountService,
    });
  }
}
function fixed2(value: number): string {
  return round2(value).toFixed(2);
}
function fixed4(value: number): string {
  return round4(value).toFixed(4);
}
function round2(value: number): number {
  return Number(value.toFixed(2));
}
function round4(value: number): number {
  return Number(value.toFixed(4));
}
