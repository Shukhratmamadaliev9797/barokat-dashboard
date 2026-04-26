export type TransferTab = 'otkazma-qilingan' | 'yetkazilgan' | 'bekor-qilingan';

export type TransferRow = {
  transferId: number;
  branchId: number;
  createdAt: string;
  customer: string;
  productTypesCount: number;
  totalQuantity: number;
  totalAmount: number;
};

export type TransferConfirmAction = {
  row: TransferRow;
  type: 'cancel' | 'archive';
};
