import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { CashFlowController } from './cash-flow.controller';
import { CashFlowDocument } from './entities/cash-flow-document.entity';
import { CashFlowLine } from './entities/cash-flow-line.entity';
import { CashFlowService } from './services/cash-flow.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([CashFlowDocument, CashFlowLine]),
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [CashFlowController],
  providers: [CashFlowService],
  exports: [CashFlowService],
})
export class CashFlowModule {}
