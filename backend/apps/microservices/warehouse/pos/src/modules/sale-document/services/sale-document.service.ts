import {
  Injectable,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import {
  CreateSaleDocumentDto,
  type CreateSaleDocumentLineDto,
} from '../dto/create-sale-document.dto';
import { SaleDocumentQueryDto } from '../dto/sale-document-query.dto';
import { UpdateSaleDocumentDto } from '../dto/update-sale-document.dto';
import { SaleDocumentLine } from '../entities/sale-document-line.entity';
import { SaleDocument } from '../entities/sale-document.entity';
import { SalePaymentLine } from '../entities/sale-payment-line.entity';
import { confirmSaleDocument } from '../helpers/sale-document-confirm.helper';
import {
  archiveSaleDocument,
  returnArchivedSaleDocument,
  unarchiveSaleDocument,
} from '../helpers/sale-document-archive.helper';
import {
  createSaleDocumentDraft,
  updateSaleDocumentDraft,
} from './sale-document.service-draft.helper';
import {
  findAllSaleDocuments,
  findOneSaleDocument,
} from './sale-document.service-query.helper';
import { WorkersUserClientService } from '../../workers-client/services/workers-user-client.service';

@Injectable()
export class SaleDocumentService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(SaleDocument)
    private readonly repo: Repository<SaleDocument>,
    @InjectRepository(SaleDocumentLine)
    private readonly lineRepo: Repository<SaleDocumentLine>,
    @InjectRepository(SalePaymentLine)
    private readonly paymentRepo: Repository<SalePaymentLine>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
    private readonly workersUsers: WorkersUserClientService,
  ) {}

  async findAll(query: SaleDocumentQueryDto): Promise<{
    count: number;
    results: SaleDocument[];
    lineCounts: Map<number, number>;
    totalPages: number;
    page: number;
    limit: number;
  }> {
    return findAllSaleDocuments({ repo: this.repo, query });
  }

  async findOne(id: number): Promise<SaleDocument> {
    return findOneSaleDocument({ repo: this.repo, id });
  }

  async create(dto: CreateSaleDocumentDto): Promise<SaleDocument> {
    const id = await createSaleDocumentDraft({
      repo: this.repo,
      lineRepo: this.lineRepo,
      paymentRepo: this.paymentRepo,
      dto,
    });
    return this.findOne(id);
  }

  async update(id: number, dto: UpdateSaleDocumentDto): Promise<SaleDocument> {
    const current = await this.findOne(id);
    const nextId = await updateSaleDocumentDraft({
      repo: this.repo,
      lineRepo: this.lineRepo,
      paymentRepo: this.paymentRepo,
      id,
      dto,
      current,
    });
    return this.findOne(nextId);
  }

  async replaceLines(
    id: number,
    lines: CreateSaleDocumentLineDto[],
  ): Promise<SaleDocument> {
    return this.update(id, { lines });
  }

  async confirm(id: number, userId = 'system'): Promise<SaleDocument> {
    return confirmSaleDocument({
      id,
      userId,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.findOne(saleDocumentId),
      ensureEmployeeExists: (employeeId: number) =>
        this.workersUsers.ensureActiveUserExists(employeeId),
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
  }

  async archive(
    id: number,
    note: string,
    userId = 'system',
  ): Promise<SaleDocument> {
    return archiveSaleDocument({
      id,
      userId,
      note,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.findOne(saleDocumentId),
    });
  }

  async unarchive(
    id: number,
    refreshPrices: boolean,
    userId = 'system',
  ): Promise<SaleDocument> {
    return unarchiveSaleDocument({
      id,
      userId,
      refreshPrices,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.findOne(saleDocumentId),
    });
  }

  async returnArchived(
    id: number,
    note: string | undefined,
    userId = 'system',
  ): Promise<SaleDocument> {
    return returnArchivedSaleDocument({
      id,
      userId,
      note,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.findOne(saleDocumentId),
    });
  }
}
