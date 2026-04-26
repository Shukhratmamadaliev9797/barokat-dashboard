import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from '../client/entities/client.entity';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { CustomerRefundController } from './customer-refund.controller';
import { CustomerRefund } from './entities/customer-refund.entity';
import { CustomerRefundService } from './services/customer-refund.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([CustomerRefund, Client]),
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [CustomerRefundController],
  providers: [CustomerRefundService],
  exports: [CustomerRefundService],
})
export class CustomerRefundModule {}
