export type CashFlowLine = {
  id: number;
  action: string;
  paymentType: string;
  flowType: 'Kirim' | 'Chiqim';
  amount: string;
  note: string;
};
