import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { FinancialAccountBalanceDto } from '../financial-account/dto/financial-account-balance.dto';
import { ReconciliationResponseDto } from '../financial-transaction/dto/reconciliation-response.dto';
import { SupplierReconciliationQueryDto } from './dto/supplier-reconciliation-query.dto';
import { SupplierResponseDto } from './dto/supplier-response.dto';
import { SupplierService } from './services/supplier.service';
import { toSupplierResponse } from './transformers/supplier.transformer';

@ApiTags('Suppliers')
@ApiBearerAuth('access-token')
@Controller('api/suppliers')
export class SupplierQueryController {
  constructor(private readonly service: SupplierService) {}

  @Get()
  @ApiOperation({ summary: 'List suppliers' })
  @ApiResponse({ status: 200, type: SupplierResponseDto, isArray: true })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async findAll(): Promise<SupplierResponseDto[]> {
    return (await this.service.findAll()).map((item) => toSupplierResponse(item));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get supplier by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiQuery({
    name: 'includeInactive',
    required: false,
    type: Boolean,
    description: 'true bo‘lsa arxivlangan (isActive=false) ta`minotchi ham qaytadi',
  })
  @ApiResponse({ status: 200, type: SupplierResponseDto })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeInactive') includeInactive?: string,
  ): Promise<SupplierResponseDto> {
    const shouldIncludeInactive =
      includeInactive === 'true' || includeInactive === '1';
    const item = await this.service.findOne(id, {
      includeInactive: shouldIncludeInactive,
    });
    if (!item) {
      throw new NotFoundException('Ta`minotchi topilmadi');
    }
    return toSupplierResponse(item);
  }

  @Get(':id/read')
  @ApiOperation({ summary: 'Read supplier by ID (including archived)' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: SupplierResponseDto })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async readAnyStatus(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SupplierResponseDto> {
    const item = await this.service.findOne(id, { includeInactive: true });
    if (!item) {
      throw new NotFoundException('Ta`minotchi topilmadi');
    }
    return toSupplierResponse(item);
  }

  @Get(':id/balance')
  @ApiOperation({ summary: 'Get supplier ledger balance by linked financial account' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: FinancialAccountBalanceDto })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async getBalance(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FinancialAccountBalanceDto> {
    return this.service.getBalanceBySupplierId(id);
  }

  @Get(':id/reconciliation')
  @ApiOperation({ summary: 'Get supplier reconciliation summary for a date range' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiQuery({ name: 'dateFrom', required: false, type: String, example: '2026-02-01' })
  @ApiQuery({ name: 'dateTo', required: false, type: String, example: '2026-02-29' })
  @ApiResponse({ status: 200, type: ReconciliationResponseDto })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async getReconciliation(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: SupplierReconciliationQueryDto,
  ): Promise<ReconciliationResponseDto> {
    return this.service.getReconciliationBySupplierId(id, query.dateFrom, query.dateTo);
  }

  @Get(':id/hard-delete-check')
  @ApiOperation({ summary: 'Get hard delete pre-check summary for supplier' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  @ModulePermissions({ module: 'suppliers', action: 'read' })
  async hardDeleteCheck(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{
    canDelete: boolean;
    references: Array<{ table: string; column: string; count: number }>;
    positiveBalances: Array<{ currency: string; balance: number }>;
    reasons: string[];
  }> {
    return this.service.hardDeleteCheck(id);
  }
}
