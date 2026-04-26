type ReceiptLine = {
  id: number | string;
  title: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export function formatReceiptMoney(value: number, currency: string): string {
  const formatted = new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0));
  return `${formatted} ${currency}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

type BuildHtmlParams = {
  lines: ReceiptLine[];
  currency: string;
  showQr: boolean;
  qrDataUrl: string | null;
  headerAlign: 'left' | 'center';
  footerAlign: 'left' | 'center';
  discountAmount: number;
  storeName: string;
  storePhone: string;
  storeAddress: string;
  showHeaderDivider: boolean;
  showDateTime: boolean;
  createdAtLabel: string;
  showDocumentNumber: boolean;
  receiptNo: string;
  showSeller: boolean;
  sellerName?: string | null;
  showParty: boolean;
  partyName?: string | null;
  qrPosition: 'top' | 'bottom';
  grandTotal: number;
  footerText: string;
  paperWidth: number;
};

export function buildReceiptPrintHtml(params: BuildHtmlParams): string {
  const linesHtml = params.lines
    .map(
      (line) => `
          <div style="padding: 6px 0; border-bottom: 1px dashed #d1d5db;">
            <div style="font-weight: 600; font-size: 11px;">${escapeHtml(line.title)}</div>
            <div style="margin-top:2px; display:flex; justify-content:space-between; gap:8px; font-size: 11px;">
              <span>${line.quantity} * ${formatReceiptMoney(line.unitPrice, params.currency)}</span>
              <span>${formatReceiptMoney(line.lineTotal, params.currency)}</span>
            </div>
          </div>
        `,
    )
    .join('');
  const qrHtml =
    params.showQr && params.qrDataUrl
      ? `<div style="margin-top:10px; text-align:center;"><img src="${params.qrDataUrl}" alt="QR" style="width:140px;height:140px;" /><div style="font-size:10px;color:#4b5563;margin-top:4px;">https://check.soliq.uz</div></div>`
      : '';
  const discountHtml =
    params.discountAmount > 0
      ? `<div style="margin-top:8px; display:flex; justify-content:space-between; font-size:11px;"><span>Chegirma</span><span>- ${formatReceiptMoney(params.discountAmount, params.currency)}</span></div>`
      : '';
  return `<!doctype html><html><head><meta charset="utf-8"/><title>Receipt</title></head>
      <body style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; margin:0; padding:14px; color:#111;">
        <div style="max-width:${params.paperWidth}px; margin:0 auto; line-height:1.45;">
          <h3 style="margin:0; text-align:${params.headerAlign}; font-size:18px; font-weight:500;">${escapeHtml(params.storeName)}</h3>
          <div style="text-align:${params.headerAlign}; font-size:11px;">${escapeHtml(params.storePhone || '-')}</div>
          <div style="text-align:${params.headerAlign}; font-size:11px;">${escapeHtml(params.storeAddress || '-')}</div>
          ${params.showHeaderDivider ? `<div style="margin:8px 0; border-top:1px dashed #d1d5db;"></div>` : ''}
          ${params.showDateTime ? `<div style="text-align:${params.headerAlign}; font-size:11px;">${escapeHtml(params.createdAtLabel)}</div>` : ''}
          ${params.showDocumentNumber && params.receiptNo ? `<div style="text-align:${params.headerAlign}; font-size:11px;">${escapeHtml(params.receiptNo)}</div>` : ''}
          ${params.showSeller && params.sellerName ? `<div style="font-size:11px; margin-top:4px;">${escapeHtml(params.sellerName)}</div>` : ''}
          ${params.showParty && params.partyName ? `<div style="font-size:11px;">${escapeHtml(params.partyName)}</div>` : ''}
          ${params.qrPosition === 'top' ? qrHtml : ''}
          <div style="margin:8px 0; border-top:1px dashed #d1d5db;"></div>
          ${linesHtml}
          <div style="margin-top:8px; border-top:1px dashed #d1d5db;"></div>
          ${discountHtml}
          <div style="margin-top:8px; display:flex; justify-content:space-between; font-size:12px; font-weight:700;"><span>Jami</span><span>${formatReceiptMoney(params.grandTotal, params.currency)}</span></div>
          ${params.qrPosition === 'bottom' ? qrHtml : ''}
          <div style="margin-top:8px; font-size:11px; text-align:${params.footerAlign};">${escapeHtml(params.footerText)}</div>
        </div>
        <script>window.onload = () => { window.print(); };</script>
      </body></html>`;
}

