import type { OnlineCouponType } from '../services/online-coupons.api';

export type OnlineCouponCreateFormValues = {
  code: string;
  name: string;
  discountType: OnlineCouponType;
  discountValue: string;
  maxDiscountAmount: string;
  minOrderAmount: string;
  usageLimit: string;
  perClientLimit: string;
  startsAt: string;
  endsAt: string;
};

export const onlineCouponCreateDefaultValues: OnlineCouponCreateFormValues = {
  code: '',
  name: '',
  discountType: 'percent',
  discountValue: '',
  maxDiscountAmount: '',
  minOrderAmount: '',
  usageLimit: '',
  perClientLimit: '',
  startsAt: '',
  endsAt: '',
};
