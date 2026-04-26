import type { SearchVariantItem } from '../types';
import { toNumber } from './number.utils';

export function resolveItemPrice(item: SearchVariantItem): number {
  return toNumber(item.wholesalePrice);
}

export function resolveIncomingPrice(item: SearchVariantItem): number {
  return toNumber(item.incomingPrice ?? item.purchasePrice ?? item.costPrice);
}
