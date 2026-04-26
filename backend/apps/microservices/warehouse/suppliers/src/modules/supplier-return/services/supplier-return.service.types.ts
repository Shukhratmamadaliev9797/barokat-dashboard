import type { Repository } from 'typeorm';
import type { Supplier } from '../../supplier/entities/supplier.entity';
import type { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import type { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import type { SupplierReturn } from '../entities/supplier-return.entity';
import type { SupplierReturnLine } from '../entities/supplier-return-line.entity';

export type SupplierReturnServiceDeps = {
  repo: Repository<SupplierReturn>;
  lineRepo: Repository<SupplierReturnLine>;
  supplierRepo: Repository<Supplier>;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
};
