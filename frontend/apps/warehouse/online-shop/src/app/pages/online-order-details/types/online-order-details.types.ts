export type EditableOrderLine = {
  id: number;
  productCode: string;
  productName: string;
  quantity: string;
  salePrice: string;
};

export type RefundStatus =
  | 'requested'
  | 'approved'
  | 'received'
  | 'paid'
  | 'cancelled';

export type OnlineOrderRefundContext = {
  refundId: number;
  status: RefundStatus;
  reason: string;
  amount: number;
};

export const ORDER_TYPE_OPTIONS = [
  'yangi',
  'sotilgan',
  'yetkazildi',
  'bekor-qilingan',
  'muvaffaqiyatsiz',
  'qaytarilgan',
] as const;
