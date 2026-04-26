import { Module } from '@nestjs/common';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { ReportController } from './report.controller';
import { ReportService } from './services/report.service';

@Module({
  imports: [AccessControlCoreModule, FinancialTransactionModule],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
