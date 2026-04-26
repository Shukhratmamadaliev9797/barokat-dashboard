import { Typography } from '@frontend-nx2/ui';
import type { WorkerFinancialTransaction, WorkerLedgerSummary } from '../types';
import {
  buildOperationLabel,
  formatDateTime,
  formatMoney,
  getLedgerCellValues,
  resolveOperationRoute,
} from '../utils';

type WorkerAktSverkaLedgerTableProps = {
  heading: string;
  transactions: WorkerFinancialTransaction[];
  summary: WorkerLedgerSummary;
  onNavigate: (path: string) => void;
};

export function WorkerAktSverkaLedgerTable({
  heading,
  transactions,
  summary,
  onNavigate,
}: WorkerAktSverkaLedgerTableProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-1 text-center">
        <Typography variant="h4" tone="white">
          Akt-sverka o&apos;zaro hisob-kitobi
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
              <th
                colSpan={2}
                className="border px-3 py-2 text-center"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                Dollar (USD)
              </th>
              <th
                colSpan={2}
                className="border px-3 py-2 text-center"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                So&apos;m (UZS)
              </th>
            </tr>
            <tr>
              <th
                className="border px-3 py-2 text-center"
                style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}
              >
                Debitor
              </th>
              <th
                className="border px-3 py-2 text-center"
                style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}
              >
                Kreditor
              </th>
              <th
                className="border px-3 py-2 text-center"
                style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}
              >
                Debitor
              </th>
              <th
                className="border px-3 py-2 text-center"
                style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}
              >
                Kreditor
              </th>
            </tr>
          </thead>

          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="border px-3 py-8 text-center"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  Ma&apos;lumot topilmadi
                </td>
              </tr>
            ) : (
              transactions.map((item) => {
                const values = getLedgerCellValues(item);
                const operationPath = resolveOperationRoute(item);
                return (
                  <tr key={item.id}>
                    <td
                      className="border px-3 py-2"
                      style={{
                        borderColor: 'var(--color-slate-border)',
                        backgroundColor: 'var(--color-panel-strong)',
                      }}
                    >
                      <button
                        type="button"
                        disabled={!operationPath}
                        onClick={() => operationPath && onNavigate(operationPath)}
                        className={
                          operationPath
                            ? 'font-medium text-[var(--color-title)] underline decoration-dotted underline-offset-4 hover:opacity-80'
                            : 'font-medium text-[var(--color-title)]'
                        }
                      >
                        {buildOperationLabel(item)}
                      </button>
                      <div className="text-xs text-[var(--color-muted)]">
                        {formatDateTime(item.transactionDate)}
                      </div>
                    </td>
                    <td className="border px-3 py-2 text-center" style={cellStyle}>
                      {values.usdDebit != null ? formatMoney(values.usdDebit, 'USD') : ''}
                    </td>
                    <td className="border px-3 py-2 text-center" style={cellStyle}>
                      {values.usdCredit != null ? formatMoney(values.usdCredit, 'USD') : ''}
                    </td>
                    <td className="border px-3 py-2 text-center" style={cellStyle}>
                      {values.uzsDebit != null ? formatMoney(values.uzsDebit, 'UZS') : ''}
                    </td>
                    <td className="border px-3 py-2 text-center" style={cellStyle}>
                      {values.uzsCredit != null ? formatMoney(values.uzsCredit, 'UZS') : ''}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>

          <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <td className="border px-3 py-2 text-right font-semibold" style={footCellStyle}>
                Davr bo&apos;yicha aylanma
              </td>
              <td className="border px-3 py-2 text-center font-semibold" style={footCellStyle}>
                {formatMoney(summary.usdDebit, 'USD')}
              </td>
              <td className="border px-3 py-2 text-center font-semibold" style={footCellStyle}>
                {formatMoney(summary.usdCredit, 'USD')}
              </td>
              <td className="border px-3 py-2 text-center font-semibold" style={footCellStyle}>
                {formatMoney(summary.uzsDebit, 'UZS')}
              </td>
              <td className="border px-3 py-2 text-center font-semibold" style={footCellStyle}>
                {formatMoney(summary.uzsCredit, 'UZS')}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

const cellStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel-strong)',
};

const footCellStyle = {
  borderColor: 'var(--color-slate-border)',
};
