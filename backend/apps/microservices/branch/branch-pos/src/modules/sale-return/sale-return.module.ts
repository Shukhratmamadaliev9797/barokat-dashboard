import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { UserBranch } from '@common/entities/user-branch.entity';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { BranchUserContextService } from '../sale-document/services/branch-user-context.service';
import { SaleReturnController } from './sale-return.controller';
import { SaleReturnDocument } from './entities/sale-return-document.entity';
import { SaleReturnLine } from './entities/sale-return-line.entity';
import { SaleReturnService } from './services/sale-return.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([SaleReturnDocument, SaleReturnLine, UserBranch]),
    AccessControlCoreModule,
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [SaleReturnController],
  providers: [SaleReturnService, BranchUserContextService],
})
export class SaleReturnModule {}
