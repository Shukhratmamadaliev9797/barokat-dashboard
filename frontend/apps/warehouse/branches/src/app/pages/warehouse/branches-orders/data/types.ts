export type OrderStatusTab =
  | 'sorovlar'
  | 'tasdiqlangan'
  | 'yetkazilgan'
  | 'rad-etilgan'
  | 'bekor-qilingan';

export type OrderLine = {
  id: number;
  productCode: string;
  productName: string;
  quantity: number;
  salePrice: number;
};

export type OnlineOrderRow = {
  id: number;
  documentNumber: string;
  createdAt: string;
  customer: string;
  phone: string;
  address: string;
  region: string;
  district: string;
  status: OrderStatusTab;
  warehouse: string;
  operator: string;
  paymentType: string;
  orderType: string;
  onlineAmount: number;
  deliveryAmount: number;
  totalAmount: number;
  discountAmount: number;
  paidAmount: number;
  exchangeRate: number;
  comment: string;
  items: OrderLine[];
};
