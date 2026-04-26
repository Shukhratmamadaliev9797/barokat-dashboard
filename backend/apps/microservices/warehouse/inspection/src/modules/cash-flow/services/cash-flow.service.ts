import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CashFlowQueryDto } from '../dto/cash-flow-query.dto';
import { CreateCashFlowDto } from '../dto/create-cash-flow.dto';
import { UpdateCashFlowDto } from '../dto/update-cash-flow.dto';
import { CashFlowDocument } from '../entities/cash-flow-document.entity';
import { CashFlowLine } from '../entities/cash-flow-line.entity';
import {
  cancelCashFlowDocument,
  removeCashFlowDocument,
} from './cash-flow/cash-flow-cancel-remove.helper';
import { createCashFlowDocument } from './cash-flow/cash-flow-create.helper';
import { updateCashFlowDocument } from './cash-flow/cash-flow-create-update.helper';
import { CashFlowActor } from './cash-flow/cash-flow.types';
import {
  applyCashFlowListFilters,
  findCashFlowWithActiveLines,
} from './cash-flow/cash-flow.utils';

@Injectable()
export class CashFlowService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(CashFlowDocument)
    private readonly docRepo: Repository<CashFlowDocument>,
    @InjectRepository(CashFlowLine)
    private readonly lineRepo: Repository<CashFlowLine>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async findAll(query: CashFlowQueryDto): Promise<{
    count: number;
    results: CashFlowDocument[];
    page: number;
    limit: number;
  }> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(200, Math.max(1, Number(query.limit ?? 20)));

    const qb = this.docRepo
      .createQueryBuilder('cf')
      .leftJoinAndSelect('cf.lines', 'line', 'line.isActive = true')
      .where('cf."isActive" = true');
    applyCashFlowListFilters(qb, query);

    qb.orderBy('cf.documentDate', 'DESC')
      .addOrderBy('cf.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [results, count] = await qb.getManyAndCount();
    for (const doc of results) {
      doc.lines = (doc.lines ?? []).sort((a, b) => a.id - b.id);
    }
    return { count, results, page, limit };
  }

  async findOne(id: number): Promise<CashFlowDocument> {
    return findCashFlowWithActiveLines(this.docRepo, this.lineRepo, id);
  }

  async create(
    dto: CreateCashFlowDto,
    actor?: CashFlowActor,
  ): Promise<CashFlowDocument> {
    const id = await createCashFlowDocument({
      dto,
      actor,
      dataSource: this.dataSource,
      docRepo: this.docRepo,
      lineRepo: this.lineRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
    return this.findOne(id);
  }

  async update(
    id: number,
    dto: UpdateCashFlowDto,
    actor?: CashFlowActor,
  ): Promise<CashFlowDocument> {
    await updateCashFlowDocument({
      id,
      dto,
      actor,
      dataSource: this.dataSource,
      docRepo: this.docRepo,
      lineRepo: this.lineRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
    return this.findOne(id);
  }

  async cancel(id: number, actor?: CashFlowActor): Promise<CashFlowDocument> {
    await cancelCashFlowDocument({
      id,
      actor,
      dataSource: this.dataSource,
      docRepo: this.docRepo,
      lineRepo: this.lineRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
    return this.findOne(id);
  }

  async remove(id: number, actor?: CashFlowActor): Promise<void> {
    await removeCashFlowDocument({
      id,
      actor,
      dataSource: this.dataSource,
      docRepo: this.docRepo,
      lineRepo: this.lineRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
  }
}
