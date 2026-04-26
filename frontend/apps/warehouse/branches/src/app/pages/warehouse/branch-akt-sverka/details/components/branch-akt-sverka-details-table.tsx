import type { BranchAktSverkaSummary, BranchFinancialTransaction } from '../types';
import {
  buildOperationLabel,
  formatBalanceLabel,
  formatDateTime,
  formatMoney,
  getRowCells,
} from '../utils';

type RowItem = BranchFinancialTransaction & { formattedDateTime: string };

type Props = {
  rows: RowItem[];
  summary: BranchAktSverkaSummary;
  onOperationClick: (item: BranchFinancialTransaction) => void;
};

export function BranchAktSverkaDetailsTable({ rows, summary, onOperationClick }: Props) {
  return (
    <div className="space-y-3">
      <div
        className="overflow-hidden rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="w-full border-collapse text-sm">
          <BranchAktSverkaTableHeader />
          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                  Ma&apos;lumot topilmadi
                </td>
              </tr>
            ) : (
              rows.map((item) => {
                const cells = getRowCells(item);
                const isOperationClickable = Number(item.referenceId ?? 0) > 0;
                return (
                  <tr key={item.id}>
                    <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
                      <button
                        type="button"
                        disabled={!isOperationClickable}
                        onClick={() => onOperationClick(item)}
                        className={isOperationClickable
                          ? 'font-medium text-[var(--color-title)] underline decoration-dotted underline-offset-4 hover:opacity-80'
                          : 'font-medium text-[var(--color-title)]'}
                      >
                        {buildOperationLabel(item)}
                      </button>
                      <div className="text-xs text-[var(--color-muted)]">
                        {item.formattedDateTime || formatDateTime(item.transactionDate)}
                      </div>
                    </td>
                    <NumericCell value={cells.usdDebit} currency="USD" />
                    <NumericCell value={cells.usdCredit} currency="USD" />
                    <NumericCell value={cells.uzsDebit} currency="UZS" />
                    <NumericCell value={cells.uzsCredit} currency="UZS" />
                  </tr>
                );
              })
            )}
          </tbody>
          <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <FooterTitle>Davr bo&apos;yicha aylanma</FooterTitle>
              <FooterCell>{formatMoney(summary.usdDebit, 'USD')}</FooterCell>
              <FooterCell>{formatMoney(summary.usdCredit, 'USD')}</FooterCell>
              <FooterCell>{formatMoney(summary.uzsDebit, 'UZS')}</FooterCell>
              <FooterCell>{formatMoney(summary.uzsCredit, 'UZS')}</FooterCell>
            </tr>
            <tr>
              <FooterTitle>Oxirgi holat</FooterTitle>
              <td colSpan={2} className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                {formatBalanceLabel(summary.usdBalance, 'USD')}
              </td>
              <td colSpan={2} className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                {formatBalanceLabel(summary.uzsBalance, 'UZS')}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function BranchAktSverkaTableHeader() {
  return (
    <thead style={{ backgroundColor: 'var(--color-panel)' }}>
      <tr>
        <th rowSpan={2} className="border px-3 py-2 text-left align-middle" style={{ borderColor: 'var(--color-slate-border)', width: '44%' }}>Operatsiya</th>
        <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>Dollar (USD)</th>
        <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>So&apos;m (UZS)</th>
      </tr>
      <tr>
        {['Fillial qarzi', 'Fillial haqqi', 'Fillial qarzi', 'Fillial haqqi'].map((label) => (
          <th key={label} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}>
            {label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function NumericCell({ value, currency }: { value: number | null; currency: 'USD' | 'UZS' }) {
  return (
    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel-strong)' }}>
      {value != null ? formatMoney(value, currency) : ''}
    </td>
  );
}

function FooterTitle({ children }: { children: string }) {
  return (
    <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
      {children}
    </td>
  );
}

function FooterCell({ children }: { children: string }) {
  return (
    <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
      {children}
    </td>
  );
}
