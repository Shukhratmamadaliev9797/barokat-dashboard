import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { QueryRunner, Repository } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { CreateFinancialTransactionDto } from '../dto/create-financial-transaction.dto';
import { FinancialTransactionQueryDto } from '../dto/financial-transaction-query.dto';
import type { ReconciliationResponseDto } from '../dto/reconciliation-response.dto';
import { FinancialTransaction } from '../entities/financial-transaction.entity';
import {
  getCashbookFromRepo,
  getReconciliationFromRepo,
  type CashbookPage,
} from '../helpers/financial-transaction-reporting.helper';
import {
  fixed2,
  fixed4,
  normalizeFinancialTransactionCreateDto,
} from './financial-transaction/financial-transaction-create.helper';
import { getFinancialTransactionLedger } from './financial-transaction/financial-transaction-ledger.helper';
import { FinancialTransactionLedgerPage } from './financial-transaction/financial-transaction.types';

export type { CashbookRow } from '../helpers/financial-transaction-reporting.helper';
export type { CashbookPage } from '../helpers/financial-transaction-reporting.helper';
export type { FinancialTransactionLedgerPage };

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
    const normalized = await normalizeFinancialTransactionCreateDto(
      dto,
      this.financialAccountService,
      qr,
    );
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
    return getFinancialTransactionLedger(this.repo, query);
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
}
