export type RefundStatus =
  | 'requested'
  | 'approved'
  | 'received'
  | 'paid'
  | 'cancelled';

export type RefundFilterTab = RefundStatus;

export type OnlineRefundRow = {
  refundId: number;
  orderId: number;
  orderNumber: string;
  customerName: string;
  phone: string;
  region: string;
  district: string;
  orderStatus: string;
  paymentProvider: string;
  orderTotal: number;
  refundAmount: number;
  refundStatus: RefundStatus;
  reason: string;
  createdAt: string;
  processedAt: string | null;
  failedAt: string | null;
  failureReason: string | null;
};
