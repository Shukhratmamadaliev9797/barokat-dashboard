import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinancialAccountModule } from '../financial-account/financial-account.module';
import { FinancialTransactionModule } from '../financial-transaction/financial-transaction.module';
import { Supplier } from '../supplier/entities/supplier.entity';
import { SupplierReturnController } from './supplier-return.controller';
import { SupplierReturn } from './entities/supplier-return.entity';
import { SupplierReturnLine } from './entities/supplier-return-line.entity';
import { SupplierReturnService } from './services/supplier-return.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([SupplierReturn, SupplierReturnLine, Supplier]),
    FinancialAccountModule,
    FinancialTransactionModule,
  ],
  controllers: [SupplierReturnController],
  providers: [SupplierReturnService],
  exports: [SupplierReturnService],
})
export class SupplierReturnModule {}

