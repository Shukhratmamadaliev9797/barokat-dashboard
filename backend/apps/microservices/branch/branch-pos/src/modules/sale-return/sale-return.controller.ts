import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreateSaleReturnDto } from './dto/create-sale-return.dto';
import { SaleReturnQueryDto } from './dto/sale-return-query.dto';
import { SaleReturnListResponseDto, SaleReturnResponseDto } from './dto/sale-return-response.dto';
import { BranchUserContextService } from '../sale-document/services/branch-user-context.service';
import { SaleReturnService } from './services/sale-return.service';
import { toSaleReturnList, toSaleReturnResponse } from './transformers/sale-return.transformer';

@ApiTags('Sale Returns')
@ApiBearerAuth('access-token')
@Controller('api/branch-sale-returns')
export class SaleReturnController {
  constructor(
    private readonly service: SaleReturnService,
    private readonly branchUserContext: BranchUserContextService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List sale return documents (P2 backend foundation)' })
  @ApiOkResponse({ type: SaleReturnListResponseDto })
  @ModulePermissions({ module: 'sale-returns', action: 'read' })
  async findAll(
    @Query() query: SaleReturnQueryDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleReturnListResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    const page = await this.service.findAll(query, branchId);
    return toSaleReturnList(page.results, page.count, page.page, page.limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get sale return detail' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleReturnResponseDto })
  @ModulePermissions({ module: 'sale-returns', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleReturnResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    return toSaleReturnResponse(await this.service.findOne(id, branchId));
  }

  @Post()
  @ApiOperation({ summary: 'Create sale return draft (P2 backend foundation)' })
  @ApiBody({ type: CreateSaleReturnDto })
  @ApiOkResponse({ type: SaleReturnResponseDto })
  @ModulePermissions({ module: 'sale-returns', action: 'create' })
  async create(
    @Body() dto: CreateSaleReturnDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleReturnResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    return toSaleReturnResponse(await this.service.create(dto, branchId));
  }

  @Post(':id/confirm')
  @ApiOperation({ summary: 'Confirm sale return (restock/writeoff + refund ledger)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleReturnResponseDto })
  @ModulePermissions({ module: 'sale-returns', action: 'confirm' })
  async confirm(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleReturnResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    const userId = String(req.user?.id ?? 'system');
    return toSaleReturnResponse(await this.service.confirm(id, branchId, userId));
  }
}
