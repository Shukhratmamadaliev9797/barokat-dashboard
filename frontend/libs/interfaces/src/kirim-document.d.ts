export interface BookVariantSearchResult {
  id: number;
  bookId: number;
  barcode?: string | null;
  code: string;
  title: string;
  productName?: string | null;
  variantText: string;
  itemType: 'book' | 'product';
  unit?: 'gram' | 'dona' | 'qadoq' | null;
  marking?: string | null;
  currentStock: number;
  price: string;
  wholesalePrice?: string | null;
  salePrice?: string | null;
  retailPrice?: string | null;
}

export interface BookVariantSearchQuery {
  q?: string;
  limit?: number;
  itemType?: 'book' | 'product';
}
