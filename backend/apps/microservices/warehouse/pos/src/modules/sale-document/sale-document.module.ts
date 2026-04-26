import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { WorkersClientModule } from '../workers-client/workers-client.module';
import { SaleDocumentCommandController } from './sale-document-command.controller';
import { SaleDocumentQueryController } from './sale-document-query.controller';
import { SaleDocumentLine } from './entities/sale-document-line.entity';
import { SaleDocument } from './entities/sale-document.entity';
import { SalePaymentLine } from './entities/sale-payment-line.entity';
import { SaleDocumentService } from './services/sale-document.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([SaleDocument, SaleDocumentLine, SalePaymentLine]),
    AccessControlCoreModule,
    FinancialAccountModule,
    FinancialTransactionModule,
    WorkersClientModule,
  ],
  controllers: [SaleDocumentQueryController, SaleDocumentCommandController],
  providers: [SaleDocumentService],
  exports: [SaleDocumentService],
})
export class SaleDocumentModule {}
