import type { RefundStatus } from '../types/online-order-details.types';

export type BackendOrderLine = {
  id?: number;
  bookVariantId?: number;
  titleSnapshot?: string | null;
  quantity?: number;
  unitPrice?: number;
  originalUnitPrice?: number | string;
  finalUnitPrice?: number | string;
  discountId?: number | string | null;
  discountType?: string | null;
  discountValue?: number | string | null;
  discountAmountPerUnit?: number | string;
  lineDiscountTotal?: number | string;
};

export type BackendOrder = {
  id: number;
  orderNumber?: string;
  createdAt?: string;
  customerName?: string;
  phone?: string | null;
  email?: string | null;
  addressLine?: string;
  apartmentOrOffice?: string | null;
  apartment_office?: string | null;
  entrance?: string | null;
  floor?: string | null;
  intercom?: string | null;
  courierNote?: string | null;
  courier_note?: string | null;
  region?: string;
  district?: string;
  deliveryType?: 'home' | 'pickup' | string;
  pickupPoint?: string | null;
  deliveryLat?: number | null;
  deliveryLng?: number | null;
  delivery_lat?: number | string | null;
  delivery_lng?: number | string | null;
  status?: string;
  paymentProvider?: string | null;
  subtotal?: number;
  deliveryFee?: number;
  totalBeforeCoupon?: number;
  couponDiscountAmount?: number;
  couponId?: number | string | null;
  couponCode?: string | null;
  couponDiscountType?: string | null;
  couponDiscountValue?: number | string | null;
  total?: number;
  notes?: string | null;
  lines?: BackendOrderLine[];
};

export type BackendRefund = {
  id?: number;
  amount?: number;
  status?: RefundStatus | string;
  reason?: string | null;
};
