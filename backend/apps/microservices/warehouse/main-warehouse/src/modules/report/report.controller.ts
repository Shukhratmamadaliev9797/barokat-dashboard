import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CashbookQueryDto } from './dto/cashbook-query.dto';
import { CashbookPageResponseDto } from './dto/cashbook-response.dto';
import { InventoryBalanceQueryDto } from './dto/inventory-balance-query.dto';
import { InventoryBalanceResponseDto } from './dto/inventory-balance-response.dto';
import { ProductAktSverkaQueryDto } from './dto/product-akt-sverka-query.dto';
import { ProductAktSverkaResponseDto } from './dto/product-akt-sverka-response.dto';
import { ProductTurnoverQueryDto } from './dto/product-turnover-query.dto';
import { ProductTurnoverResponseDto } from './dto/product-turnover-response.dto';
import { SalesRegisterQueryDto } from './dto/sales-register-query.dto';
import { SalesRegisterResponseDto } from './dto/sales-register-response.dto';
import { SupplierProductTurnoverQueryDto } from './dto/supplier-product-turnover-query.dto';
import { SupplierProductTurnoverResponseDto } from './dto/supplier-product-turnover-response.dto';
import { ReportService } from './services/report.service';

@ApiTags('Reports')
@ApiBearerAuth('access-token')
@Controller('api/reports')
export class ReportController {
  constructor(private readonly service: ReportService) {}

  @Get('cashbook')
  @ApiOperation({ summary: 'Get cashbook (cashbook) ledger view' })
  @ApiOkResponse({ type: CashbookPageResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  getCashbook(
    @Query() query: CashbookQueryDto,
  ): Promise<CashbookPageResponseDto> {
    return this.service.getCashbook(query);
  }

  @Get('sales-register')
  @ApiOperation({ summary: 'Sales register report (branch-aware)' })
  @ApiOkResponse({ type: SalesRegisterResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  getSalesRegister(
    @Query() query: SalesRegisterQueryDto,
  ): Promise<SalesRegisterResponseDto> {
    return this.service.getSalesRegister(query);
  }

  @Get('product-akt-sverka')
  @ApiOperation({ summary: 'Product akt-sverka (kirim/chiqim ledger)' })
  @ApiOkResponse({ type: ProductAktSverkaResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  getProductAktSverka(
    @Query() query: ProductAktSverkaQueryDto,
  ): Promise<ProductAktSverkaResponseDto> {
    return this.service.getProductAktSverka(query);
  }

  @Get('product-turnover')
  @ApiOperation({ summary: 'Product turnover report (1C-style)' })
  @ApiOkResponse({ type: ProductTurnoverResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  getProductTurnover(
    @Query() query: ProductTurnoverQueryDto,
  ): Promise<ProductTurnoverResponseDto> {
    return this.service.getProductTurnover(query);
  }

  @Get('inventory-balance')
  @ApiOperation({ summary: "Inventory balance report (mahsulot qoldig'i)" })
  @ApiOkResponse({ type: InventoryBalanceResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  getInventoryBalance(
    @Query() query: InventoryBalanceQueryDto,
  ): Promise<InventoryBalanceResponseDto> {
    return this.service.getInventoryBalance(query);
  }

  @Get('supplier-product-turnover')
  @ApiOperation({ summary: "Supplier product turnover (ta'minotchi tovar aylanmasi)" })
  @ApiOkResponse({ type: SupplierProductTurnoverResponseDto })
  @ModulePermissions({ module: 'reports', action: 'read' })
  getSupplierProductTurnover(
    @Query() query: SupplierProductTurnoverQueryDto,
  ): Promise<SupplierProductTurnoverResponseDto> {
    return this.service.getSupplierProductTurnover(query);
  }
}
