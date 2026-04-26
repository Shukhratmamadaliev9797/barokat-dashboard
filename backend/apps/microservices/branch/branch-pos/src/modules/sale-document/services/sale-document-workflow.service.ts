import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import {
  archiveSaleDocument,
  returnArchivedSaleDocument,
  unarchiveSaleDocument,
} from '../helpers/sale-document-archive.helper';
import { cancelSaleDocument } from '../helpers/sale-document-cancel.helper';
import { confirmSaleDocument } from '../helpers/sale-document-confirm.helper';
import { SaleDocument } from '../entities/sale-document.entity';
import { WorkersUserClientService } from '../../workers-client/services/workers-user-client.service';
import { SaleDocumentQueryService } from './sale-document-query.service';

@Injectable()
export class SaleDocumentWorkflowService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
    private readonly workersUsers: WorkersUserClientService,
    private readonly queryService: SaleDocumentQueryService,
  ) {}

  async confirm(id: number, userId = 'system'): Promise<SaleDocument> {
    return confirmSaleDocument({
      id,
      userId,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.queryService.findOne(saleDocumentId),
      ensureEmployeeExists: (employeeId: number) => this.workersUsers.ensureActiveUserExists(employeeId),
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
  }

  async cancel(id: number, userId = 'system'): Promise<SaleDocument> {
    return cancelSaleDocument({
      id,
      userId,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.queryService.findOne(saleDocumentId),
      ensureEmployeeExists: (employeeId: number) => this.workersUsers.ensureActiveUserExists(employeeId),
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    });
  }

  async archive(id: number, note: string, userId = 'system'): Promise<SaleDocument> {
    return archiveSaleDocument({
      id,
      userId,
      note,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.queryService.findOne(saleDocumentId),
    });
  }

  async unarchive(id: number, refreshPrices: boolean, userId = 'system'): Promise<SaleDocument> {
    return unarchiveSaleDocument({
      id,
      userId,
      refreshPrices,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.queryService.findOne(saleDocumentId),
    });
  }

  async returnArchived(id: number, note: string | undefined, userId = 'system'): Promise<SaleDocument> {
    return returnArchivedSaleDocument({
      id,
      userId,
      note,
      dataSource: this.dataSource,
      findOne: (saleDocumentId: number) => this.queryService.findOne(saleDocumentId),
    });
  }
}
