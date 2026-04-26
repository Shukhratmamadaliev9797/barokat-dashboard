import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { SupplierCommandController } from './supplier-command.controller';
import { SupplierPaymentController } from './supplier-payment.controller';
import { SupplierQueryController } from './supplier-query.controller';
import { SupplierPayment } from './entities/supplier-payment.entity';
import { Supplier } from './entities/supplier.entity';
import { SupplierService } from './services/supplier.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Supplier, SupplierPayment]),
    AccessControlCoreModule,
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [
    SupplierQueryController,
    SupplierPaymentController,
    SupplierCommandController,
  ],
  providers: [SupplierService],
  exports: [SupplierService],
})
export class SupplierModule {}
