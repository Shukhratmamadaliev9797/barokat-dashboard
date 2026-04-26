import type {
  SupplierFinancialTransactionItem,
  SupplierItem,
} from '../../../suppliers/services/suppliers.api';

export type { SupplierFinancialTransactionItem, SupplierItem };

export type SupplierAktSverkaLedgerSummary = {
  usd: {
    debit: number;
    credit: number;
    balance: number;
  };
  uzs: {
    debit: number;
    credit: number;
    balance: number;
  };
};

export type SupplierAktSverkaLedgerCellValues = {
  usdDebit: number | null;
  usdCredit: number | null;
  uzsDebit: number | null;
  uzsCredit: number | null;
};

export type SupplierAktSverkaPaths = {
  suppliersPath: string;
  aktSverkaPath: string;
  incomingPaymentsPath: string;
  outgoingPaymentsPath: string;
};

export type SupplierAktSverkaReportResult = {
  filteredRows: SupplierFinancialTransactionItem[];
  summary: SupplierAktSverkaLedgerSummary;
};
