import { DEFAULT_LOCAL_SETTINGS } from '../constants';
import type {
  LocalPreviewSettings,
  ReceiptTemplate,
  ReceiptTemplateSavePayload,
} from '../types';

export function formatMoney(value: number, currency: 'UZS' | 'USD') {
  return `${new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)} ${currency}`;
}

export function normalizeLocalSettings(
  template: Partial<ReceiptTemplate>,
): LocalPreviewSettings {
  return {
    storePhone: template.storePhone ?? DEFAULT_LOCAL_SETTINGS.storePhone,
    storeAddress: template.storeAddress ?? DEFAULT_LOCAL_SETTINGS.storeAddress,
    paperSize:
      template.paperSize === '58mm' || template.paperSize === '80mm'
        ? template.paperSize
        : DEFAULT_LOCAL_SETTINGS.paperSize,
    showDateTime:
      typeof template.showDateTime === 'boolean'
        ? template.showDateTime
        : DEFAULT_LOCAL_SETTINGS.showDateTime,
    showDocumentNumber:
      typeof template.showDocumentNumber === 'boolean'
        ? template.showDocumentNumber
        : DEFAULT_LOCAL_SETTINGS.showDocumentNumber,
    showHeaderDivider:
      typeof template.showHeaderDivider === 'boolean'
        ? template.showHeaderDivider
        : DEFAULT_LOCAL_SETTINGS.showHeaderDivider,
    headerAlign:
      template.headerAlign === 'left' || template.headerAlign === 'center'
        ? template.headerAlign
        : DEFAULT_LOCAL_SETTINGS.headerAlign,
    footerAlign:
      template.footerAlign === 'left' || template.footerAlign === 'center'
        ? template.footerAlign
        : DEFAULT_LOCAL_SETTINGS.footerAlign,
    qrPosition:
      template.qrPosition === 'top' || template.qrPosition === 'bottom'
        ? template.qrPosition
        : DEFAULT_LOCAL_SETTINGS.qrPosition,
  };
}

export function toSavePayload(params: {
  storeName: string;
  footerText: string;
  showQr: boolean;
  showSeller: boolean;
  showParty: boolean;
  localSettings: LocalPreviewSettings;
}): ReceiptTemplateSavePayload {
  const { storeName, footerText, showQr, showSeller, showParty, localSettings } =
    params;

  return {
    storeName: storeName.trim() || 'Barakot Book',
    footerText: footerText.trim() || 'Xaridingiz uchun rahmat!',
    showQr,
    showSeller,
    showParty,
    storePhone:
      localSettings.storePhone.trim() || DEFAULT_LOCAL_SETTINGS.storePhone,
    storeAddress:
      localSettings.storeAddress.trim() || DEFAULT_LOCAL_SETTINGS.storeAddress,
    paperSize: localSettings.paperSize,
    showDateTime: localSettings.showDateTime,
    showDocumentNumber: localSettings.showDocumentNumber,
    showHeaderDivider: localSettings.showHeaderDivider,
    headerAlign: localSettings.headerAlign,
    footerAlign: localSettings.footerAlign,
    qrPosition: localSettings.qrPosition,
  };
}

export function parseUpdatedAt(value: string | null | undefined) {
  return value ?? null;
}
