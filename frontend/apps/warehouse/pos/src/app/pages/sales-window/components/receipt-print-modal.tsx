import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Button, ModalLayout } from '@frontend-nx2/ui';
import { ReceiptPreviewContent } from '../../../shared/receipt/components/receipt-preview-content';
import {
  buildReceiptPrintHtml,
  formatReceiptMoney,
} from './receipt-print-modal.helpers';

type ReceiptLine = {
  id: number | string;
  title: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

type Props = {
  isOpen: boolean;
  title: string;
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
  sellerName?: string | null;
  partyName?: string | null;
  documentNumber?: string | null;
  currency: string;
  createdAtIso: string;
  lines: ReceiptLine[];
  grandTotal: number;
  discountAmount?: number;
  onClose: () => void;
};

export function ReceiptPrintModal({
  isOpen,
  title,
  storeName,
  footerText,
  showQr,
  showSeller,
  showParty,
  storePhone,
  storeAddress,
  paperSize,
  showDateTime,
  showDocumentNumber,
  showHeaderDivider,
  headerAlign,
  footerAlign,
  qrPosition,
  sellerName,
  partyName,
  documentNumber,
  currency,
  createdAtIso,
  lines,
  grandTotal,
  discountAmount = 0,
  onClose,
}: Props) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  const qrPayload = useMemo(() => {
    const rows = lines
      .map((line) => `${line.title}|${line.quantity}|${line.unitPrice}`)
      .join(';');
    return JSON.stringify({
      documentNumber: documentNumber ?? null,
      total: grandTotal,
      currency,
      createdAt: createdAtIso,
      lines: rows,
    });
  }, [createdAtIso, currency, documentNumber, grandTotal, lines]);

  useEffect(() => {
    let cancelled = false;
    if (!isOpen || !showQr) {
      setQrDataUrl(null);
      return;
    }
    void QRCode.toDataURL(qrPayload, { width: 132, margin: 1 })
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, qrPayload, showQr]);

  if (!isOpen) return null;
  const createdAtLabel = new Date(createdAtIso).toLocaleString('uz-UZ');
  const receiptNo = documentNumber?.trim() || 'CHK-UNKNOWN';
  const paperWidth = paperSize === '58mm' ? 250 : 320;

  const printNow = () => {
    const printWindow = window.open('', '_blank', 'width=420,height=740');
    if (!printWindow) return;
    const html = buildReceiptPrintHtml({
      lines,
      currency,
      showQr,
      qrDataUrl,
      headerAlign,
      footerAlign,
      discountAmount,
      storeName,
      storePhone,
      storeAddress,
      showHeaderDivider,
      showDateTime,
      createdAtLabel,
      showDocumentNumber,
      receiptNo,
      showSeller,
      sellerName,
      showParty,
      partyName,
      qrPosition,
      grandTotal,
      footerText,
      paperWidth,
    });
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      width={paperWidth + 80}
      widthClassName="max-w-md"
      footer={
        <Button
          type="button"
          tone="primary"
          size="sm"
          label="Chop etish"
          onClick={printNow}
        />
      }
    >
        <ReceiptPreviewContent
          paperWidthPx={paperWidth}
          storeName={storeName}
          storePhone={storePhone}
          storeAddress={storeAddress}
          headerAlign={headerAlign}
          footerAlign={footerAlign}
          qrPosition={qrPosition}
          showHeaderDivider={showHeaderDivider}
          showDateTime={showDateTime}
          showDocumentNumber={showDocumentNumber}
          showSeller={showSeller}
          showParty={showParty}
          showQr={showQr}
          receiptDateLabel={createdAtLabel}
          receiptNo={receiptNo}
          sellerName={sellerName}
          partyName={partyName}
          lines={lines}
          discountAmount={discountAmount}
          grandTotal={grandTotal}
          footerText={footerText}
          qrDataUrl={qrDataUrl}
          formatMoney={(value) => formatReceiptMoney(value, currency)}
        />
    </ModalLayout>
  );
}
