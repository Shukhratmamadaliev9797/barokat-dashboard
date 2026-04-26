export type SupplierPaymentsTextKeyPrefix =
  | 'app.suppliers.paymentPage'
  | 'app.suppliers.paymentToSupplierPage';

export type SupplierPaymentsDirection = 'DEBIT' | 'CREDIT';

export type SupplierPaymentsPageProps = {
  autoOpenCreate?: boolean;
  textKeyPrefix?: SupplierPaymentsTextKeyPrefix;
  transactionDirection?: SupplierPaymentsDirection;
};
