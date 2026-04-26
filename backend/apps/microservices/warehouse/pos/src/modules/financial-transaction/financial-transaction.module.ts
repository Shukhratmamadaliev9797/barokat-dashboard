import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionController } from './financial-transaction.controller';
import { FinancialTransaction } from './entities/financial-transaction.entity';
import { FinancialTransactionService } from './services/financial-transaction.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([FinancialTransaction]),
    AccessControlCoreModule,
    FinancialAccountModule,
  ],
  controllers: [FinancialTransactionController],
  providers: [FinancialTransactionService],
  exports: [FinancialTransactionService],
})
export class FinancialTransactionModule {}
