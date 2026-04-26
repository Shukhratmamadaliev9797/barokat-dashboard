import { SectionContainer } from '@frontend-nx2/ui';
import { ReceiptPreviewContent } from '../../../shared/receipt/receipt-preview-content';
import { formatMoney } from '../utils';

type CheckTemplatePreviewProps = {
  paperWidthPx: number;
  storeName: string;
  storePhone: string;
  storeAddress: string;
  headerAlign: 'left' | 'center';
  footerAlign: 'left' | 'center';
  qrPosition: 'top' | 'bottom';
  showHeaderDivider: boolean;
  showDateTime: boolean;
  showDocumentNumber: boolean;
  showSeller: boolean;
  showParty: boolean;
  showQr: boolean;
  receiptDateLabel: string;
  receiptNo: string;
  lines: Array<{ id: number; title: string; quantity: number; price: number }>;
  total: number;
  footerText: string;
  qrDataUrl: string | null;
  previewCurrency: 'UZS' | 'USD';
  updatedAt: string | null;
};

export function CheckTemplatePreview({
  paperWidthPx,
  storeName,
  storePhone,
  storeAddress,
  headerAlign,
  footerAlign,
  qrPosition,
  showHeaderDivider,
  showDateTime,
  showDocumentNumber,
  showSeller,
  showParty,
  showQr,
  receiptDateLabel,
  receiptNo,
  lines,
  total,
  footerText,
  qrDataUrl,
  previewCurrency,
  updatedAt,
}: CheckTemplatePreviewProps) {
  return (
    <SectionContainer label="Chek preview" containerClassName="p-4 md:p-5">
      <div className="mt-3">
        <ReceiptPreviewContent
          paperWidthPx={paperWidthPx}
          storeName={storeName || 'Barakot Book'}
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
          receiptDateLabel={receiptDateLabel}
          receiptNo={receiptNo}
          sellerName="admin"
          partyName="Namuna mijoz"
          lines={lines.map((line) => ({
            id: line.id,
            title: line.title,
            quantity: line.quantity,
            unitPrice: line.price,
            lineTotal: line.quantity * line.price,
          }))}
          grandTotal={total}
          footerText={footerText}
          qrDataUrl={qrDataUrl}
          formatMoney={(value: number) => formatMoney(value, previewCurrency)}
        />
      </div>

      {updatedAt ? (
        <p className="mt-3 text-xs" style={{ color: 'var(--color-muted)' }}>
          Oxirgi yangilanish: {new Date(updatedAt).toLocaleString('uz-UZ')}
        </p>
      ) : null}
    </SectionContainer>
  );
}
