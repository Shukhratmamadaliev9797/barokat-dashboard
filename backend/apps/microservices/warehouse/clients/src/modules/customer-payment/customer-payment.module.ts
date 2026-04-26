import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from '../client/entities/client.entity';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { CustomerPaymentController } from './customer-payment.controller';
import { CustomerPayment } from './entities/customer-payment.entity';
import { CustomerPaymentService } from './services/customer-payment.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([CustomerPayment, Client]),
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [CustomerPaymentController],
  providers: [CustomerPaymentService],
  exports: [CustomerPaymentService],
})
export class CustomerPaymentModule {}
