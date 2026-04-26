import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { UserBranch } from '@common/entities/user-branch.entity';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { WorkersClientModule } from '../workers-client/workers-client.module';
import { SaleDocumentController } from './sale-document.controller';
import { SaleDocumentWorkflowController } from './sale-document-workflow.controller';
import { SaleDocumentLine } from './entities/sale-document-line.entity';
import { SaleDocument } from './entities/sale-document.entity';
import { SalePaymentLine } from './entities/sale-payment-line.entity';
import { BranchUserContextService } from './services/branch-user-context.service';
import { SaleDocumentDraftService } from './services/sale-document-draft.service';
import { SaleDocumentQueryService } from './services/sale-document-query.service';
import { SaleDocumentService } from './services/sale-document.service';
import { SaleDocumentWorkflowService } from './services/sale-document-workflow.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SaleDocument,
      SaleDocumentLine,
      SalePaymentLine,
      UserBranch,
    ]),
    AccessControlCoreModule,
    FinancialAccountModule,
    FinancialTransactionModule,
    WorkersClientModule,
  ],
  controllers: [SaleDocumentController, SaleDocumentWorkflowController],
  providers: [
    SaleDocumentService,
    SaleDocumentQueryService,
    SaleDocumentDraftService,
    SaleDocumentWorkflowService,
    BranchUserContextService,
  ],
  exports: [SaleDocumentService],
})
export class SaleDocumentModule {}
