type ReceiptPreviewLine = {
  id: string | number;
  title: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

type ReceiptPreviewContentProps = {
  paperWidthPx: number;
  storeName: string;
  storePhone?: string | null;
  storeAddress?: string | null;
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
  sellerName?: string | null;
  partyName?: string | null;
  lines: ReceiptPreviewLine[];
  discountAmount?: number;
  grandTotal: number;
  footerText?: string | null;
  qrDataUrl?: string | null;
  formatMoney: (value: number) => string;
};

export function ReceiptPreviewContent({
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
  sellerName,
  partyName,
  lines,
  discountAmount = 0,
  grandTotal,
  footerText,
  qrDataUrl,
  formatMoney,
}: ReceiptPreviewContentProps) {
  const normalizedStoreName = storeName?.trim() || 'Barakot Book';
  const normalizedPhone = storePhone?.trim() || '-';
  const normalizedAddress = storeAddress?.trim() || '-';
  const normalizedSeller = sellerName?.trim() || '';
  const normalizedParty = partyName?.trim() || '';
  const normalizedFooter = footerText?.trim() || 'Xaridingiz uchun rahmat!';

  const qrBlock =
    showQr && qrDataUrl ? (
      <div className="mt-3 flex flex-col items-center gap-1">
        <img src={qrDataUrl} alt="QR code" className="h-[140px] w-[140px]" />
        <p className="text-[10px] text-slate-600">https://check.soliq.uz</p>
      </div>
    ) : showQr ? (
      <div className="mt-3 flex flex-col items-center gap-1">
        <div className="h-[140px] w-[140px] rounded border border-slate-300" />
        <p className="text-[10px] text-slate-600">https://check.soliq.uz</p>
      </div>
    ) : null;

  return (
    <div
      className="rounded-xl border p-4"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-background)',
      }}
    >
      <div
        className="mx-auto rounded-lg border p-3 text-sm leading-relaxed"
        style={{
          width: `${paperWidthPx}px`,
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-white)',
          color: '#111827',
          boxShadow: '0 12px 24px rgba(15, 23, 42, 0.18)',
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        }}
      >
        <p
          className="text-[18px] font-medium tracking-wide"
          style={{ textAlign: headerAlign }}
        >
          {normalizedStoreName}
        </p>
        <p className="text-[11px]" style={{ textAlign: headerAlign }}>
          {normalizedPhone}
        </p>
        <p className="text-[11px]" style={{ textAlign: headerAlign }}>
          {normalizedAddress}
        </p>

        {showHeaderDivider ? (
          <div className="my-2 border-t border-dashed border-slate-400" />
        ) : null}

        {showDateTime ? (
          <p className="text-[11px]" style={{ textAlign: headerAlign }}>
            {receiptDateLabel}
          </p>
        ) : null}
        {showDocumentNumber ? (
          <p className="text-[11px]" style={{ textAlign: headerAlign }}>
            {receiptNo}
          </p>
        ) : null}
        {showSeller && normalizedSeller ? (
          <p className="text-[11px]">{normalizedSeller}</p>
        ) : null}
        {showParty && normalizedParty ? <p className="text-[11px]">{normalizedParty}</p> : null}

        {qrPosition === 'top' ? qrBlock : null}

        <div className="my-2 border-t border-dashed border-slate-400" />
        <div className="space-y-2">
          {lines.map((line) => (
            <div key={line.id} className="py-1">
              <p className="text-[11px] font-medium">{line.title}</p>
              <div className="mt-0.5 flex items-center justify-between text-[11px]">
                <span>
                  {line.quantity} * {formatMoney(line.unitPrice)}
                </span>
                <span>{formatMoney(line.lineTotal)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="my-2 border-t border-dashed border-slate-400" />
        <div className="space-y-1 text-[12px]">
          {discountAmount > 0 ? (
            <div className="flex items-center justify-between text-[11px]">
              <span>Chegirma</span>
              <span>- {formatMoney(discountAmount)}</span>
            </div>
          ) : null}
          <div className="flex items-center justify-between font-semibold">
            <span>Jami</span>
            <span>{formatMoney(grandTotal)}</span>
          </div>
        </div>

        {qrPosition === 'bottom' ? qrBlock : null}

        <p className="mt-3 text-[11px]" style={{ textAlign: footerAlign }}>
          {normalizedFooter}
        </p>
      </div>
    </div>
  );
}

