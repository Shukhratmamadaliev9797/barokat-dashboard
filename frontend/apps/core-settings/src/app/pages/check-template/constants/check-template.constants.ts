import type { LocalPreviewSettings, ReceiptLinePreview } from '../types';

export const DEFAULT_LOCAL_SETTINGS: LocalPreviewSettings = {
  storePhone: '+998 90 123 45 67',
  storeAddress: 'Toshkent sh., Chilonzor',
  paperSize: '80mm',
  showDateTime: true,
  showDocumentNumber: true,
  showHeaderDivider: true,
  headerAlign: 'center',
  footerAlign: 'center',
  qrPosition: 'bottom',
};

export const INPUT_STYLE = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export const PREVIEW_LINES: ReceiptLinePreview[] = [
  { id: 1, title: 'Namuna mahsulot 1', quantity: 2, price: 50000 },
  { id: 2, title: 'Namuna mahsulot 2', quantity: 1, price: 89000 },
  { id: 3, title: 'Namuna mahsulot 3', quantity: 3, price: 12000 },
];

export const PREVIEW_RECEIPT_NO = 'CHK-2026-00125';

export const PREVIEW_RECEIPT_DATE = '24.03.2026 12:00';

export const PREVIEW_CURRENCY = 'UZS' as const;
