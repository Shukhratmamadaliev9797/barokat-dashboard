import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { ReconciliationResponseDto } from '../financial-transaction/dto/reconciliation-response.dto';
import { CashbookPageResponseDto } from './dto/cashbook-response.dto';
import { CashbookQueryDto } from './dto/cashbook-query.dto';
import { ReportReconciliationQueryDto } from './dto/report-reconciliation-query.dto';
import { ReportService } from './services/report.service';

@ApiTags('Reports')
@ApiBearerAuth('access-token')
@Controller('api/reports')
export class ReportController {
  constructor(private readonly service: ReportService) {}

  @Get('reconciliation')
  @ApiOperation({
    summary: 'Get reconciliation summary by financial account and date range',
  })
  @ApiOkResponse({ type: ReconciliationResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  async getReconciliation(
    @Query() query: ReportReconciliationQueryDto,
  ): Promise<ReconciliationResponseDto> {
    return this.service.getReconciliation(query);
  }

  @Get('cashbook')
  @ApiOperation({ summary: 'Get cashbook (cashbook) ledger view' })
  @ApiOkResponse({ type: CashbookPageResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  async getCashbook(
    @Query() query: CashbookQueryDto,
  ): Promise<CashbookPageResponseDto> {
    return this.service.getCashbook(query);
  }
}
