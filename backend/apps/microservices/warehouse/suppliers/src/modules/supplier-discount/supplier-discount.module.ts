import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { Supplier } from '../supplier/entities/supplier.entity';
import { SupplierDiscountController } from './supplier-discount.controller';
import { SupplierDiscount } from './entities/supplier-discount.entity';
import { SupplierDiscountLine } from './entities/supplier-discount-line.entity';
import { SupplierDiscountService } from './services/supplier-discount.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([SupplierDiscount, SupplierDiscountLine, Supplier]),
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [SupplierDiscountController],
  providers: [SupplierDiscountService],
  exports: [SupplierDiscountService],
})
export class SupplierDiscountModule {}
