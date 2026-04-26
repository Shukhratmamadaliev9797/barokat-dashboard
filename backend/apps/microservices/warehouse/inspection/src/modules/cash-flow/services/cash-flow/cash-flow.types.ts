import { DataSource, EntityManager, Repository } from 'typeorm';
import { FinancialAccountService } from '../../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../../financial-transaction/services/financial-transaction.service';
import { CreateCashFlowDto } from '../../dto/create-cash-flow.dto';
import { UpdateCashFlowDto } from '../../dto/update-cash-flow.dto';
import { CashFlowDocument } from '../../entities/cash-flow-document.entity';
import { CashFlowLine } from '../../entities/cash-flow-line.entity';

export type CashFlowActor = {
  id?: number | string;
  username?: string;
  name?: string;
  surname?: string;
};

export type CashFlowDeps = {
  dataSource: DataSource;
  docRepo: Repository<CashFlowDocument>;
  lineRepo: Repository<CashFlowLine>;
  financialAccountService: FinancialAccountService;
  financialTransactionService: FinancialTransactionService;
};

export type CreateCashFlowArgs = CashFlowDeps & {
  dto: CreateCashFlowDto;
  actor?: CashFlowActor;
};

export type UpdateCashFlowArgs = CashFlowDeps & {
  id: number;
  dto: UpdateCashFlowDto;
  actor?: CashFlowActor;
};

export type CancelCashFlowArgs = CashFlowDeps & {
  id: number;
  actor?: CashFlowActor;
};

export type RemoveCashFlowArgs = CashFlowDeps & {
  id: number;
  actor?: CashFlowActor;
};

export type StockMovementParams = {
  userId: string;
  warehouseId: number;
  bookVariantId: number;
  direction: 'IN' | 'OUT';
  sourceType:
    | 'purchase_receipt'
    | 'inventory_document'
    | 'supplier_return'
    | 'sale'
    | 'sale_return'
    | 'manual';
  sourceId: number;
  sourceLineId?: number;
  stockLotId?: number;
  lotNumber?: string;
  quantity: number;
  unitCost?: number;
  currency?: 'UZS' | 'USD' | 'CARD';
  exchangeRate?: number;
  movedAt: Date;
  notes?: string;
  counterpartyType?: 'supplier' | 'customer' | 'employee' | 'branch';
  counterpartyId?: number;
};

export type BuildNextDocumentNumber = (
  docRepo: Repository<CashFlowDocument>,
  documentDate: Date,
) => Promise<string>;

export type ResolveUsdRateSnapshot = (
  manager: EntityManager,
) => Promise<number>;
