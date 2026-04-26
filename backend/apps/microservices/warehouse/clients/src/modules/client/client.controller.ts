import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { FinancialAccountBalanceDto } from '../financial-account/dto/financial-account-balance.dto';
import { ReconciliationResponseDto } from '../financial-transaction/dto/reconciliation-response.dto';
import { CreateClientDto } from './dto/create-client.dto';
import { ClientResponseDto } from './dto/client-response.dto';
import { ClientReconciliationQueryDto } from './dto/client-reconciliation-query.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientService } from './services/client.service';
import { toClientResponse } from './transformers/client.transformer';

@ApiTags('Clients')
@ApiBearerAuth('access-token')
@Controller('api/clients')
export class ClientController {
  constructor(private readonly service: ClientService) {}

  @Get()
  @ApiOperation({ summary: 'List clients' })
  @ApiResponse({ status: 200, type: ClientResponseDto, isArray: true })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async findAll(): Promise<ClientResponseDto[]> {
    return (await this.service.findAll()).map((item) => toClientResponse(item));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get client by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: ClientResponseDto })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ClientResponseDto> {
    const item = await this.service.findOne(id);
    if (!item) throw new NotFoundException('Klient topilmadi');
    return toClientResponse(item);
  }

  @Get(':id/balance')
  @ApiOperation({
    summary: 'Get client ledger balance by linked financial account',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: FinancialAccountBalanceDto })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async getBalance(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FinancialAccountBalanceDto> {
    return this.service.getBalanceByClientId(id);
  }

  @Get(':id/akt-sverka')
  @ApiOperation({
    summary: 'Get client reconciliation summary for a date range',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: ReconciliationResponseDto })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async getReconciliation(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: ClientReconciliationQueryDto,
  ): Promise<ReconciliationResponseDto> {
    return this.service.getReconciliationByClientId(
      id,
      query.dateFrom,
      query.dateTo,
    );
  }

  @Get(':id/hard-delete-check')
  @ApiOperation({ summary: 'Get hard delete pre-check summary for client' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ModulePermissions({ module: 'clients', action: 'read' })
  async hardDeleteCheck(@Param('id', ParseIntPipe) id: number): Promise<{
    canDelete: boolean;
    references: Array<{ table: string; column: string; count: number }>;
    saleDocumentsCount: number;
    positiveBalances: Array<{ currency: string; balance: number }>;
    reasons: string[];
  }> {
    return this.service.hardDeleteCheck(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create client' })
  @ApiBody({ type: CreateClientDto })
  @ApiResponse({ status: 201, type: ClientResponseDto })
  @ModulePermissions({ module: 'clients', action: 'create' })
  async create(@Body() dto: CreateClientDto): Promise<ClientResponseDto> {
    return toClientResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update client' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateClientDto })
  @ApiResponse({ status: 200, type: ClientResponseDto })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ModulePermissions({ module: 'clients', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateClientDto,
  ): Promise<ClientResponseDto> {
    return toClientResponse(await this.service.update(id, dto));
  }

  @Delete(':id/hard-delete')
  @ApiOperation({
    summary:
      'Hard delete client (only when no linked sales and positive balances)',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({
    status: 400,
    description:
      "Client can't be hard deleted due to linked data or positive balances",
  })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ModulePermissions({ module: 'clients', action: 'delete' })
  async hardDelete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.hardDelete(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete client' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ModulePermissions({ module: 'clients', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
