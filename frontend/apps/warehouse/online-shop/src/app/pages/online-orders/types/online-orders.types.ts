export type OrderStatusTab =
  | 'yangi'
  | 'sotilgan'
  | 'yetkazildi'
  | 'muvaffaqiyatsiz'
  | 'bekor-qilingan'
  | 'qaytarilgan';

export type OnlineOrderBackendStatus =
  | 'created'
  | 'paid'
  | 'delivered'
  | 'failed'
  | 'cancelled'
  | 'returned';

export type OrderStatusFilterTab = Exclude<OnlineOrderBackendStatus, 'created'>;

export type OrderLine = {
  id: number;
  productCode: string;
  productName: string;
  quantity: number;
  originalPrice: number;
  discountPrice: number;
  lineDiscountTotal: number;
  salePrice: number;
  discountId?: number | null;
  discountName?: string | null;
  discountType?: string | null;
  discountValue?: number | null;
};

export type OnlineOrderRow = {
  id: number;
  clientId?: number | null;
  documentNumber: string;
  createdAt: string;
  customer: string;
  phone: string;
  email?: string;
  address: string;
  region: string;
  district: string;
  deliveryType?: 'home' | 'pickup';
  pickupPoint?: string;
  deliveryLat?: number;
  deliveryLng?: number;
  apartmentOrOffice?: string;
  entrance?: string;
  floor?: string;
  intercom?: string;
  courierNote?: string;
  status: OrderStatusTab;
  statusCode?: OnlineOrderBackendStatus;
  warehouse: string;
  operator: string;
  paymentType: string;
  orderType: string;
  onlineAmount: number;
  deliveryAmount: number;
  totalAmount: number;
  discountAmount: number;
  couponDiscountAmount?: number;
  couponId?: number | null;
  couponCode?: string | null;
  couponName?: string | null;
  couponDiscountType?: string | null;
  couponDiscountValue?: number | null;
  paidAmount: number;
  exchangeRate: number;
  comment: string;
  items: OrderLine[];
};
