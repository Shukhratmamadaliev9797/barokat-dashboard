import { Module } from '@nestjs/common';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { ReportController } from './report.controller';
import { ReportInventoryBalanceService } from './services/report/report-inventory-balance.service';
import { ReportProductAktSverkaService } from './services/report/report-product-akt-sverka.service';
import { ReportProductTurnoverService } from './services/report/report-product-turnover.service';
import { ReportSalesRegisterService } from './services/report/report-sales-register.service';
import { ReportSupplierProductTurnoverService } from './services/report/report-supplier-product-turnover.service';
import { ReportService } from './services/report.service';

@Module({
  imports: [AccessControlCoreModule, FinancialTransactionModule],
  controllers: [ReportController],
  providers: [
    ReportService,
    ReportInventoryBalanceService,
    ReportProductTurnoverService,
    ReportProductAktSverkaService,
    ReportSalesRegisterService,
    ReportSupplierProductTurnoverService,
  ],
})
export class ReportModule {}
