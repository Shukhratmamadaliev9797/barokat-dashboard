import type { ProductKind } from '../services/product-akt-sverka.api';

export type KindFilter = ProductKind | 'all';

export function formatStock(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 3,
  }).format(Number.isFinite(value) ? value : 0);
}

export function kindLabel(kind: ProductKind) {
  return kind === 'product' ? 'Tovar' : 'Kitob';
}
