import type { SupplierDiscountDetail } from '../../services/supplier-discounts.api';

export type { SupplierDiscountDetail };

export type DiscountLineView = {
  id: number;
  title: string;
  unit: string;
  quantity: number;
  oldPrice: number;
  newPrice: number;
  oldTotalAmount: number;
  newTotalAmount: number;
};
