import { Injectable } from '@nestjs/common';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import {
  CashbookPageResponseDto,
  toCashbookPageResponse,
} from '../dto/cashbook-response.dto';
import { CashbookQueryDto } from '../dto/cashbook-query.dto';
import { ReportReconciliationQueryDto } from '../dto/report-reconciliation-query.dto';

@Injectable()
export class ReportService {
  constructor(
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async getReconciliation(query: ReportReconciliationQueryDto) {
    return this.financialTransactionService.getReconciliation(
      query.accountId,
      query.dateFrom,
      query.dateTo,
      query.branchId,
    );
  }

  async getCashbook(query: CashbookQueryDto): Promise<CashbookPageResponseDto> {
    const page = await this.financialTransactionService.getCashbook(
      query.dateFrom,
      query.dateTo,
      query.page,
      query.limit,
      query.branchId,
    );
    return toCashbookPageResponse(page);
  }
}
