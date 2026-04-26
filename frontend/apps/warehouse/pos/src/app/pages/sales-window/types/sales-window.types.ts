export type DiscountMode = 'percent' | 'amount';
export type PriceMode = 'wholesale' | 'sale' | 'retail';
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';
export type PartyType = 'customer' | 'supplier' | 'employee';
export type SearchMode = 'code' | 'name' | 'qrcode';

export type PosCatalogItem = {
  variantId: number;
  bookId: number;
  code: string;
  productName: string;
  unit: string;
  price: number;
  wholesalePrice: number;
  salePrice: number;
  retailPrice: number;
  totalStock: number;
  serial: string;
  itemType?: 'book' | 'product';
  variantText?: string;
};

export type PosRowItem = PosCatalogItem & {
  quantity: number;
  priceTier: PriceMode | 'manual';
  sourceSaleLineId?: number;
  sourceSaleId?: number;
  actualBookVariantId?: number;
  maxReturnableQuantity?: number;
};

export type PosSearchVariantResponse = {
  id: number;
  bookId: number;
  barcode?: string | null;
  code: string;
  title: string;
  variantText?: string;
  itemType?: 'book' | 'product';
  unit?: string | null;
  currentStock?: number;
  wholesalePrice?: string | number | null;
  salePrice?: string | number | null;
  retailPrice?: string | number | null;
  selectedPrice?: string | number | null;
  priceCurrency?: 'UZS' | 'USD';
};

export type SalesWindowContextResponse = {
  usdRate: number;
  effectiveAt: string;
  currencies: Array<'UZS' | 'USD'>;
  priceTiers: Array<'retail' | 'sale' | 'wholesale'>;
  receiptModes: Array<'check' | 'no-check'>;
  paymentChannels: Array<'cash' | 'terminal'>;
};

export type ReceiptTemplateResponse = {
  warehouseId: number;
  storeName: string;
  footerText: string;
  showQr: boolean;
  showSeller: boolean;
  showParty: boolean;
  storePhone: string;
  storeAddress: string;
  paperSize: '58mm' | '80mm';
  showDateTime: boolean;
  showDocumentNumber: boolean;
  showHeaderDivider: boolean;
  headerAlign: 'left' | 'center';
  footerAlign: 'left' | 'center';
  qrPosition: 'top' | 'bottom';
  updatedAt: string;
};

export type ReceiptPreviewState = {
  isOpen: boolean;
  title: string;
  documentNumber?: string | null;
  createdAtIso: string;
  currency: 'UZS' | 'USD';
  sellerName?: string | null;
  partyName?: string | null;
  discountAmount: number;
  lines: Array<{
    id: number | string;
    title: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  grandTotal: number;
};

export type SellerOption = { id: number; username: string; displayName: string };

export type PartyOption = {
  id: number;
  type: PartyType;
  name: string;
  phone?: string | null;
  balanceUzs?: number;
  balanceUsd?: number;
};

export type SalesWindowPartyResponse = {
  id?: number | string;
  type?: 'customer' | 'supplier' | 'employee';
  name?: string | null;
  phone?: string | null;
  balanceUzs?: number | string | null;
  balanceUsd?: number | string | null;
};

export type PosPartyBalanceResponse = { partyName?: string | null };

export type BannerState = { tone: 'success' | 'error' | 'info'; text: string };
export type EditableField = HTMLInputElement | HTMLTextAreaElement;
export type ArchivedSaleRef = { id: number; documentNumber: string };

export type ArchivedSaleLine = {
  title: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type ArchivedSaleDetailsState = {
  isLoading: boolean;
  error: string | null;
  lines: ArchivedSaleLine[];
};

export type PosNumpadKey = {
  label: string;
  action: string;
  tone?: 'default' | 'danger';
};
