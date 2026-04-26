export type SearchVariantItem = {
  id: number;
  categoryId?: number | null;
  code?: string;
  title?: string;
  productName?: string | null;
  currentStock?: string | number | null;
  incomingPrice?: string | number | null;
  purchasePrice?: string | number | null;
  costPrice?: string | number | null;
  wholesalePrice?: string | number | null;
  salePrice?: string | number | null;
  retailPrice?: string | number | null;
};
