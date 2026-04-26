import { Injectable } from '@nestjs/common';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CashbookQueryDto } from '../dto/cashbook-query.dto';
import {
  CashbookPageResponseDto,
  toCashbookPageResponse,
} from '../dto/cashbook-response.dto';
import { InventoryBalanceQueryDto } from '../dto/inventory-balance-query.dto';
import { InventoryBalanceResponseDto } from '../dto/inventory-balance-response.dto';
import { ProductAktSverkaQueryDto } from '../dto/product-akt-sverka-query.dto';
import { ProductAktSverkaResponseDto } from '../dto/product-akt-sverka-response.dto';
import { ProductTurnoverQueryDto } from '../dto/product-turnover-query.dto';
import { ProductTurnoverResponseDto } from '../dto/product-turnover-response.dto';
import { SalesRegisterQueryDto } from '../dto/sales-register-query.dto';
import { SalesRegisterResponseDto } from '../dto/sales-register-response.dto';
import { SupplierProductTurnoverQueryDto } from '../dto/supplier-product-turnover-query.dto';
import { SupplierProductTurnoverResponseDto } from '../dto/supplier-product-turnover-response.dto';
import { ReportInventoryBalanceService } from './report/report-inventory-balance.service';
import { ReportProductAktSverkaService } from './report/report-product-akt-sverka.service';
import { ReportProductTurnoverService } from './report/report-product-turnover.service';
import { ReportSalesRegisterService } from './report/report-sales-register.service';
import { ReportSupplierProductTurnoverService } from './report/report-supplier-product-turnover.service';

@Injectable()
export class ReportService {
  constructor(
    private readonly financialTransactionService: FinancialTransactionService,
    private readonly productTurnoverService: ReportProductTurnoverService,
    private readonly inventoryBalanceService: ReportInventoryBalanceService,
    private readonly productAktSverkaService: ReportProductAktSverkaService,
    private readonly salesRegisterService: ReportSalesRegisterService,
    private readonly supplierProductTurnoverService: ReportSupplierProductTurnoverService,
  ) {}

  async getCashbook(query: CashbookQueryDto): Promise<CashbookPageResponseDto> {
    const page = await this.financialTransactionService.getCashbook(
      query.dateFrom,
      query.dateTo,
      query.page,
      query.limit,
    );
    return toCashbookPageResponse(page);
  }

  getProductTurnover(
    query: ProductTurnoverQueryDto,
  ): Promise<ProductTurnoverResponseDto> {
    return this.productTurnoverService.getProductTurnover(query);
  }

  getInventoryBalance(
    query: InventoryBalanceQueryDto,
  ): Promise<InventoryBalanceResponseDto> {
    return this.inventoryBalanceService.getInventoryBalance(query);
  }

  getSupplierProductTurnover(
    query: SupplierProductTurnoverQueryDto,
  ): Promise<SupplierProductTurnoverResponseDto> {
    return this.supplierProductTurnoverService.getSupplierProductTurnover(query);
  }

  getProductAktSverka(
    query: ProductAktSverkaQueryDto,
  ): Promise<ProductAktSverkaResponseDto> {
    return this.productAktSverkaService.getProductAktSverka(query);
  }

  getSalesRegister(
    query: SalesRegisterQueryDto,
  ): Promise<SalesRegisterResponseDto> {
    return this.salesRegisterService.getSalesRegister(query);
  }
}
