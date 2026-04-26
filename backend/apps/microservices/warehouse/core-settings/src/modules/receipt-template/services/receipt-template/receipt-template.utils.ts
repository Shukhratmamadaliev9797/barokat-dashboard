import { ReceiptTemplateResponseDto } from '../../dto/receipt-template-response.dto';
import { ReceiptTemplateRow } from './receipt-template.types';

export function normalizePaperSize(value: unknown): string {
  const raw = String(value ?? '')
    .trim()
    .toLowerCase();
  if (raw === '58mm') return '58mm';
  return '80mm';
}

export function normalizeAlign(value: unknown): string {
  const raw = String(value ?? '')
    .trim()
    .toLowerCase();
  if (raw === 'left') return 'left';
  return 'center';
}

export function normalizeQrPosition(value: unknown): string {
  const raw = String(value ?? '')
    .trim()
    .toLowerCase();
  if (raw === 'top') return 'top';
  return 'bottom';
}

export function normalizeText(
  value: unknown,
  fallback: string | null | undefined,
  maxLength: number,
): string {
  const raw = typeof value === 'string' ? value.trim() : '';
  const source = raw || String(fallback ?? '').trim();
  return source.slice(0, maxLength);
}

export function toBoolean(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value > 0;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true' || normalized === 't' || normalized === '1')
      return true;
    if (normalized === 'false' || normalized === 'f' || normalized === '0')
      return false;
  }
  return fallback;
}

export function toIso(value: Date | string | null): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string' && value.trim()) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString();
  }
  return new Date().toISOString();
}

export function defaultReceiptTemplateRow(
  warehouseId: number,
): ReceiptTemplateRow {
  return {
    warehouseId,
    storeName: 'Barakot Book',
    footerText: 'Xaridingiz uchun rahmat!',
    showQr: true,
    showSeller: true,
    showParty: true,
    storePhone: '+998 90 123 45 67',
    storeAddress: 'Toshkent sh., Chilonzor',
    paperSize: '80mm',
    showDateTime: true,
    showDocumentNumber: true,
    showHeaderDivider: true,
    headerAlign: 'center',
    footerAlign: 'center',
    qrPosition: 'bottom',
    updatedAt: new Date().toISOString(),
  };
}

export function toReceiptTemplateResponse(
  row: ReceiptTemplateRow,
  warehouseId: number,
): ReceiptTemplateResponseDto {
  return {
    warehouseId: Number(row.warehouseId ?? warehouseId),
    storeName: normalizeText(row.storeName, 'Barakot Book', 255),
    footerText: normalizeText(row.footerText, 'Xaridingiz uchun rahmat!', 500),
    showQr: toBoolean(row.showQr, true),
    showSeller: toBoolean(row.showSeller, true),
    showParty: toBoolean(row.showParty, true),
    storePhone: normalizeText(row.storePhone, '+998 90 123 45 67', 64),
    storeAddress: normalizeText(
      row.storeAddress,
      'Toshkent sh., Chilonzor',
      255,
    ),
    paperSize: normalizePaperSize(row.paperSize),
    showDateTime: toBoolean(row.showDateTime, true),
    showDocumentNumber: toBoolean(row.showDocumentNumber, true),
    showHeaderDivider: toBoolean(row.showHeaderDivider, true),
    headerAlign: normalizeAlign(row.headerAlign),
    footerAlign: normalizeAlign(row.footerAlign),
    qrPosition: normalizeQrPosition(row.qrPosition),
    updatedAt: toIso(row.updatedAt),
  };
}
