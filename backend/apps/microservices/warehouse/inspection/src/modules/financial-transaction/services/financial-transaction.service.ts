import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { getCurrentExchangeRate } from '@common/utils';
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
  PAYMENT_METHODS,
  REFERENCE_TYPES,
  SUPPORTED_CURRENCIES,
  TRANSACTION_DIRS,
  TRANSACTION_TYPES,
  type PaymentMethod,
  type ReferenceType,
  type SupportedCurrency,
} from '../helpers/financial-transaction.enums';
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
  ): Promise<{
    financialAccountId: number;
    type: (typeof TRANSACTION_TYPES)[number];
    direction: (typeof TRANSACTION_DIRS)[number];
    amount: number;
    currency: SupportedCurrency;
    exchangeRate: number;
    amountInUzs: number;
    paymentMethod?: PaymentMethod;
    referenceId?: number;
    referenceType?: ReferenceType;
    branchId?: number;
    transactionDate: Date;
    notes?: string;
  }> {
    const financialAccountId = Number(dto.financialAccountId);
    if (!Number.isInteger(financialAccountId) || financialAccountId <= 0) {
      throw new BadRequestException(
        'financialAccountId must be a positive integer',
      );
    }
    const account = await this.financialAccountService.findActiveById(
      financialAccountId,
      qr,
    );
    if (!account) {
      throw new BadRequestException(
        `Financial account ${financialAccountId} not found`,
      );
    }
    const type = String(dto.type ?? '').toUpperCase();
    if (
      !TRANSACTION_TYPES.includes(type as (typeof TRANSACTION_TYPES)[number])
    ) {
      throw new BadRequestException('Invalid transaction type');
    }
    const direction = String(dto.direction ?? '').toUpperCase();
    if (
      !TRANSACTION_DIRS.includes(direction as (typeof TRANSACTION_DIRS)[number])
    ) {
      throw new BadRequestException('Invalid transaction direction');
    }
    const amount = Number(dto.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException('amount must be greater than 0');
    }
    const currency = String(
      dto.currency ?? '',
    ).toUpperCase() as SupportedCurrency;
    if (!SUPPORTED_CURRENCIES.includes(currency)) {
      throw new BadRequestException('Unsupported currency');
    }
    const paymentMethod = dto.paymentMethod
      ? (String(dto.paymentMethod).toUpperCase() as PaymentMethod)
      : undefined;
    if (paymentMethod && !PAYMENT_METHODS.includes(paymentMethod)) {
      throw new BadRequestException('Unsupported payment method');
    }
    const referenceType = dto.referenceType
      ? (String(dto.referenceType) as ReferenceType)
      : undefined;
    if (referenceType && !REFERENCE_TYPES.includes(referenceType)) {
      throw new BadRequestException('Unsupported reference type');
    }
    const referenceId =
      dto.referenceId == null ? undefined : Number(dto.referenceId);
    if (
      referenceId != null &&
      (!Number.isInteger(referenceId) || referenceId <= 0)
    ) {
      throw new BadRequestException('referenceId must be a positive integer');
    }
    const branchId = dto.branchId == null ? undefined : Number(dto.branchId);
    if (branchId != null && (!Number.isInteger(branchId) || branchId <= 0)) {
      throw new BadRequestException('branchId must be a positive integer');
    }
    const transactionDate =
      dto.transactionDate instanceof Date
        ? dto.transactionDate
        : new Date(dto.transactionDate as unknown as string);
    if (Number.isNaN(transactionDate.getTime())) {
      throw new BadRequestException('transactionDate must be a valid date');
    }
    let exchangeRate = Number(dto.exchangeRate ?? 1);
    if (currency === 'UZS' || currency === 'CARD') {
      exchangeRate = 1;
    }
    if (currency === 'USD') {
      const db = qr?.manager ?? this.repo.manager;
      exchangeRate = (await getCurrentExchangeRate(db, 'USD', 'UZS')).rate;
    }
    if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
      throw new BadRequestException('exchangeRate must be greater than 0');
    }
    return {
      financialAccountId,
      type: type as (typeof TRANSACTION_TYPES)[number],
      direction: direction as (typeof TRANSACTION_DIRS)[number],
      amount: round2(amount),
      currency,
      exchangeRate: round4(exchangeRate),
      amountInUzs: round2(amount * exchangeRate),
      paymentMethod,
      referenceId,
      referenceType,
      branchId,
      transactionDate,
      notes: dto.notes?.trim() || undefined,
    };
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
