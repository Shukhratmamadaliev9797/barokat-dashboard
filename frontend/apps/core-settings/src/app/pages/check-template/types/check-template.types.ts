export type PreviewSize = '58mm' | '80mm';

export type TextAlign = 'left' | 'center';

export type QrPosition = 'top' | 'bottom';

export type ReceiptTemplate = {
  warehouseId: number;
  storeName: string;
  footerText: string;
  showQr: boolean;
  showSeller: boolean;
  showParty: boolean;
  storePhone: string;
  storeAddress: string;
  paperSize: PreviewSize;
  showDateTime: boolean;
  showDocumentNumber: boolean;
  showHeaderDivider: boolean;
  headerAlign: TextAlign;
  footerAlign: TextAlign;
  qrPosition: QrPosition;
  updatedAt: string;
};

export type LocalPreviewSettings = {
  storePhone: string;
  storeAddress: string;
  paperSize: PreviewSize;
  showDateTime: boolean;
  showDocumentNumber: boolean;
  showHeaderDivider: boolean;
  headerAlign: TextAlign;
  footerAlign: TextAlign;
  qrPosition: QrPosition;
};

export type ReceiptLinePreview = {
  id: number;
  title: string;
  quantity: number;
  price: number;
};

export type ReceiptTemplateSavePayload = Partial<ReceiptTemplate>;
