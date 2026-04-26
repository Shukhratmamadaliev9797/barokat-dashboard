import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { FinancialTransactionQueryDto } from './dto/financial-transaction-query.dto';
import {
  FinancialTransactionListResponseDto,
  type FinancialTransactionResponseDto,
} from './dto/financial-transaction-response.dto';
import { FinancialTransactionService } from './services/financial-transaction.service';
import { toFinancialTransactionResponse } from './transformers/financial-transaction.transformer';

@ApiTags('Financial Transactions')
@ApiBearerAuth('access-token')
@Controller('api/financial-transactions')
export class FinancialTransactionController {
  constructor(private readonly service: FinancialTransactionService) {}

  @Get()
  @ApiOperation({
    summary: 'Paginated financial ledger transactions with filters',
  })
  @ApiOkResponse({ type: FinancialTransactionListResponseDto })
  @ModulePermissions({ module: 'financial-transactions', action: 'read' })
  async getLedger(
    @Query() query: FinancialTransactionQueryDto,
  ): Promise<FinancialTransactionListResponseDto> {
    const page = await this.service.getLedger(query);
    const results: FinancialTransactionResponseDto[] = page.results.map(
      (item) => toFinancialTransactionResponse(item),
    );

    return {
      count: page.count,
      results,
      totalPages: page.totalPages,
      page: page.page,
      limit: page.limit,
    };
  }
}
