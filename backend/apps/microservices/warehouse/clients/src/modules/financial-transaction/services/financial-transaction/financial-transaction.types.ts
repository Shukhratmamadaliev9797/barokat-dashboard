import { FinancialTransaction } from '../../entities/financial-transaction.entity';

export type FinancialTransactionLedgerPage = {
  count: number;
  results: FinancialTransaction[];
  totalPages: number;
  page: number;
  limit: number;
};
