export type ReceiptTemplateRow = {
  warehouseId: number | string;
  storeName: string | null;
  footerText: string | null;
  showQr: boolean | string | number | null;
  showSeller: boolean | string | number | null;
  showParty: boolean | string | number | null;
  storePhone: string | null;
  storeAddress: string | null;
  paperSize: string | null;
  showDateTime: boolean | string | number | null;
  showDocumentNumber: boolean | string | number | null;
  showHeaderDivider: boolean | string | number | null;
  headerAlign: string | null;
  footerAlign: string | null;
  qrPosition: string | null;
  updatedAt: Date | string | null;
};
