import { Controller, Get, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { BookVariantSearchQueryDto } from './dto/book-variant-search-query.dto';
import { BookVariantSearchResponseDto } from './dto/book-variant-search-response.dto';
import { PosPartyBalanceQueryDto } from './dto/pos-party-balance-query.dto';
import { PosPartyBalanceResponseDto } from './dto/pos-party-balance-response.dto';
import { SalesWindowContextResponseDto } from './dto/sales-window-context-response.dto';
import { SalesWindowPartyQueryDto } from './dto/sales-window-party-query.dto';
import { SalesWindowPartyResponseDto } from './dto/sales-window-party-response.dto';
import { SalesWindowSellerQueryDto } from './dto/sales-window-seller-query.dto';
import { SalesWindowSellerResponseDto } from './dto/sales-window-seller-response.dto';
import { BranchUserContextService } from '../sale-document/services/branch-user-context.service';
import { PosService } from './services/pos.service';

@ApiTags('POS')
@ApiBearerAuth('access-token')
@Controller('api/branch-pos')
export class PosController {
  constructor(
    private readonly service: PosService,
    private readonly branchUserContext: BranchUserContextService,
  ) {}

  @Get('search-variants')
  @ApiOperation({ summary: 'POS variant search' })
  @ApiOkResponse({ type: BookVariantSearchResponseDto, isArray: true })
  @ModulePermissions({ module: 'pos', action: 'read' })
  async searchVariants(
    @Query() query: BookVariantSearchQueryDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BookVariantSearchResponseDto[]> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(
      req.user?.id,
    );
    return this.service.searchVariants(query, branchId);
  }

  @Get('party-balance')
  @ApiOperation({ summary: 'POS party balance preview (supplier/customer/employee)' })
  @ApiOkResponse({ type: PosPartyBalanceResponseDto })
  @ModulePermissions({ module: 'pos', action: 'read' })
  getPartyBalance(@Query() query: PosPartyBalanceQueryDto): Promise<PosPartyBalanceResponseDto> {
    return this.service.getPartyBalance(query);
  }

  @Get('sales-window/context')
  @ApiOperation({ summary: 'POS sales window static metadata + current USD rate' })
  @ApiOkResponse({ type: SalesWindowContextResponseDto })
  @ModulePermissions({ module: 'pos', action: 'read' })
  getSalesWindowContext(): Promise<SalesWindowContextResponseDto> {
    return this.service.getSalesWindowContext();
  }

  @Get('sales-window/sellers')
  @ApiOperation({ summary: 'List assignable sellers (currently all active users)' })
  @ApiOkResponse({ type: SalesWindowSellerResponseDto, isArray: true })
  @ModulePermissions({ module: 'pos', action: 'read' })
  listSalesWindowSellers(
    @Query() query: SalesWindowSellerQueryDto,
  ): Promise<SalesWindowSellerResponseDto[]> {
    return this.service.listSalesWindowSellers(query.branchId);
  }

  @Get('sales-window/parties')
  @ApiOperation({ summary: 'List assignable buyers: customers and suppliers' })
  @ApiOkResponse({ type: SalesWindowPartyResponseDto, isArray: true })
  @ModulePermissions({ module: 'pos', action: 'read' })
  listSalesWindowParties(
    @Query() query: SalesWindowPartyQueryDto,
  ): Promise<SalesWindowPartyResponseDto[]> {
    return this.service.listSalesWindowParties(query);
  }
}
