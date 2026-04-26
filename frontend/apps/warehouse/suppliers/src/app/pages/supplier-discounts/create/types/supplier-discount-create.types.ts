import type {
  IncomingLine,
  IncomingOption,
  SupplierOption,
} from '../../services/supplier-discounts.api';

export type { IncomingLine, IncomingOption, SupplierOption };

export type DiscountLine = IncomingLine & {
  newPrice: number;
  newTotalAmount: number;
};
