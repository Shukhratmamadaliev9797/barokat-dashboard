import { Typography } from '@frontend-nx2/ui';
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
} from '../utils';

type SupplierAktSverkaDetailLedgerTableProps = {
  heading: string;
  loadingReport: boolean;
  rows: SupplierFinancialTransactionItem[];
  summary: SupplierAktSverkaLedgerSummary | null;
  onOperationClick: (item: SupplierFinancialTransactionItem) => void;
};

export function SupplierAktSverkaDetailLedgerTable({
  heading,
  loadingReport,
  rows,
  summary,
  onOperationClick,
}: SupplierAktSverkaDetailLedgerTableProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-1 text-center">
        <Typography variant="h4" tone="white">
          Akt-sverka o'zaro hisob-kitobi
        </Typography>
        <Typography variant="caption" tone="muted">
          {heading}
        </Typography>
      </div>

      <div
        className="overflow-hidden rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="w-full border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th
                rowSpan={2}
                className="border px-3 py-2 text-left align-middle"
                style={{ borderColor: 'var(--color-slate-border)', width: '44%' }}
              >
                Operatsiya
              </th>
              <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                Dollar (USD)
              </th>
              <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                So'm (UZS)
              </th>
            </tr>
            <tr>
              <th className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}>
                Do'kon qarzi
              </th>
              <th className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}>
                Do'kon haqqi
              </th>
              <th className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}>
                Do'kon qarzi
              </th>
              <th className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}>
                Do'kon haqqi
              </th>
            </tr>
          </thead>
          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            {loadingReport ? (
              <tr>
                <td colSpan={5} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                  Yuklanmoqda...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                  Ma'lumot topilmadi
                </td>
              </tr>
            ) : (
              rows.map((item) => {
                const values = getLedgerCellValues(item);
                const clickable = Number(item.referenceId ?? 0) > 0;
                return (
                  <tr key={item.id}>
                    <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
                      <button
                        type="button"
                        disabled={!clickable}
                        onClick={() => onOperationClick(item)}
                        className={
                          clickable
                            ? 'font-medium text-[var(--color-title)] underline decoration-dotted underline-offset-4 hover:opacity-80'
                            : 'font-medium text-[var(--color-title)]'
                        }
                      >
                        {buildOperationLabel(item)}
                      </button>
                      <div className="text-xs text-[var(--color-muted)]">{formatDateTime(item.transactionDate)}</div>
                    </td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
                      {values.usdDebit != null ? formatMoney(values.usdDebit, 'USD') : ''}
                    </td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
                      {values.usdCredit != null ? formatMoney(values.usdCredit, 'USD') : ''}
                    </td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
                      {values.uzsDebit != null ? formatMoney(values.uzsDebit, 'UZS') : ''}
                    </td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
                      {values.uzsCredit != null ? formatMoney(values.uzsCredit, 'UZS') : ''}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
          <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                Davr bo'yicha aylanma
              </td>
              <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(summary?.usd.debit ?? 0, 'USD')}</td>
              <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(summary?.usd.credit ?? 0, 'USD')}</td>
              <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(summary?.uzs.debit ?? 0, 'UZS')}</td>
              <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(summary?.uzs.credit ?? 0, 'UZS')}</td>
            </tr>
            <tr>
              <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                Oxirgi holat
              </td>
              <td colSpan={2} className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                {formatBalanceLabel(summary?.usd.balance ?? 0, 'USD', 'supplier')}
              </td>
              <td colSpan={2} className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                {formatBalanceLabel(summary?.uzs.balance ?? 0, 'UZS', 'supplier')}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
