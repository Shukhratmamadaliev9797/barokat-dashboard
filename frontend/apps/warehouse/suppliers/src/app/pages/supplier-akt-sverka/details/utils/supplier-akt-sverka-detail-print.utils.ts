import type {
  SupplierAktSverkaLedgerSummary,
  SupplierFinancialTransactionItem,
} from '../types';
import {
  buildOperationLabel,
  formatBalanceLabel,
  formatDateTime,
  formatMoney,
  getLedgerCellValues,
} from './supplier-akt-sverka-detail-format.utils';

type PrintInput = {
  heading: string;
  dateFrom: string;
  dateTo: string;
  transactions: SupplierFinancialTransactionItem[];
  summary: SupplierAktSverkaLedgerSummary | null;
};

function escapeHtml(value: string) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function openSupplierAktSverkaPrint({
  heading,
  dateFrom,
  dateTo,
  transactions,
  summary,
}: PrintInput) {
  if (typeof window === 'undefined') return;

  const reportDate = new Date().toLocaleDateString('ru-RU');
  const periodFrom = dateFrom ? new Date(dateFrom).toLocaleDateString('ru-RU') : '___';
  const periodTo = dateTo ? new Date(dateTo).toLocaleDateString('ru-RU') : '___';
  const saldoDate = dateFrom ? new Date(dateFrom).toLocaleDateString('ru-RU') : reportDate;

  const rowsHtml = transactions
    .map((item) => {
      const values = getLedgerCellValues(item);
      return `
        <tr>
          <td><div style="font-weight:600">${escapeHtml(buildOperationLabel(item))}</div><div style="font-size:11px;color:#4b5563">${escapeHtml(formatDateTime(item.transactionDate))}</div></td>
          <td style="text-align:center">${values.usdDebit != null ? escapeHtml(formatMoney(values.usdDebit, 'USD')) : ''}</td>
          <td style="text-align:center">${values.usdCredit != null ? escapeHtml(formatMoney(values.usdCredit, 'USD')) : ''}</td>
          <td style="text-align:center">${values.uzsDebit != null ? escapeHtml(formatMoney(values.uzsDebit, 'UZS')) : ''}</td>
          <td style="text-align:center">${values.uzsCredit != null ? escapeHtml(formatMoney(values.uzsCredit, 'UZS')) : ''}</td>
        </tr>
      `;
    })
    .join('');

  const html = `
    <!doctype html>
    <html lang="uz">
      <head>
        <meta charset="utf-8" />
        <title>Ta'minotchi akt-sverkasi</title>
        <style>
          @page { size: A4 landscape; margin: 12mm; }
          body { margin: 0; color: #111827; background: #ffffff; font-family: Arial, sans-serif; font-size: 12px; }
          .wrap { padding: 4px; } .meta { display: flex; gap: 24px; margin-bottom: 8px; font-size: 12px; } .meta b { margin-right: 6px; }
          .head { text-align: center; margin: 4px 0 12px; } .line { margin-top: 4px; } .fill-line { display: inline-block; min-width: 280px; border-bottom: 1px solid #6b7280; height: 14px; vertical-align: middle; }
          table { width: 100%; border-collapse: collapse; } th, td { border: 1px dashed #9ca3af; padding: 5px 7px; vertical-align: top; } thead th, tfoot td { background: #f6f5e8; font-weight: 700; }
          .group-head { font-size: 15px; font-weight: 700; } .sub-head { font-size: 12px; font-weight: 600; } .center { text-align: center; } .right { text-align: right; } .bold { font-weight: 700; } .muted { color: #4b5563; font-size: 11px; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="meta">
            <div><b>Sana:</b>${escapeHtml(reportDate)}</div>
            <div><b>Davr:</b>${escapeHtml(periodFrom)} - ${escapeHtml(periodTo)}</div>
            <div><b>Valyuta:</b>Dollar va so'm</div>
            <div><b>Ta'minotchi:</b>${escapeHtml(heading)}</div>
          </div>
          <div class="head">
            <div class="group-head">Akt-sverka o'zaro hisob-kitobi</div>
            <div class="line">Biz, quyidagilar imzo chekuvchilar, vakili <span class="fill-line"></span> va</div>
            <div class="line">vakili <span class="fill-line"></span></div>
            <div class="line">o'zaro hisob-kitob bo'yicha akt-sverka o'tkazildi</div>
          </div>
          <table>
            <thead>
              <tr><th rowspan="2" style="text-align:left;width:44%" class="group-head">Operatsiya</th><th colspan="2" class="group-head center">Dollar (USD)</th><th colspan="2" class="group-head center">So'm (UZS)</th></tr>
              <tr><th style="width:14%" class="sub-head center">Do'kon qarzi</th><th style="width:14%" class="sub-head center">Do'kon haqqi</th><th style="width:14%" class="sub-head center">Do'kon qarzi</th><th style="width:14%" class="sub-head center">Do'kon haqqi</th></tr>
            </thead>
            <tbody><tr><td class="muted">Boshlang'ich holat (${escapeHtml(saldoDate)})</td><td></td><td></td><td></td><td></td></tr>${rowsHtml}</tbody>
            <tfoot>
              <tr><td class="right">Davr bo'yicha aylanma</td><td class="center">${escapeHtml(formatMoney(summary?.usd.debit ?? 0, 'USD'))}</td><td class="center">${escapeHtml(formatMoney(summary?.usd.credit ?? 0, 'USD'))}</td><td class="center">${escapeHtml(formatMoney(summary?.uzs.debit ?? 0, 'UZS'))}</td><td class="center">${escapeHtml(formatMoney(summary?.uzs.credit ?? 0, 'UZS'))}</td></tr>
              <tr><td class="right bold">Oxirgi holat</td><td colspan="2" class="center bold">${escapeHtml(formatBalanceLabel(summary?.usd.balance ?? 0, 'USD', 'supplier'))}</td><td colspan="2" class="center bold">${escapeHtml(formatBalanceLabel(summary?.uzs.balance ?? 0, 'UZS', 'supplier'))}</td></tr>
            </tfoot>
          </table>
        </div>
      </body>
    </html>
  `;

  const printWindow = window.open('', '_blank', 'width=1200,height=900');
  if (!printWindow) return;
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  const doPrint = () => {
    try {
      printWindow.focus();
      printWindow.print();
    } catch {
      // ignore runtime print errors
    }
  };

  printWindow.onload = doPrint;
  setTimeout(doPrint, 250);
}
