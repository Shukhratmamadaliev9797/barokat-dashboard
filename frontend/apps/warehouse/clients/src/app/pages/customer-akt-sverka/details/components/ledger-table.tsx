import { Typography } from '@frontend-nx2/ui';
import type { ClientFinancialTransactionItem } from '../../../../services/clients.api';
import type { LedgerSummary } from '../types';
import { LedgerTableBody } from './ledger-table-body';
import { LedgerTableFooter } from './ledger-table-footer';

type CustomerAktSverkaLedgerTableProps = {
  heading: string;
  loading: boolean;
  transactions: ClientFinancialTransactionItem[];
  summary: LedgerSummary | null;
  onOperationClick?: (item: ClientFinancialTransactionItem) => void;
};

export function CustomerAktSverkaLedgerTable({
  heading,
  loading,
  transactions,
  summary,
  onOperationClick,
}: CustomerAktSverkaLedgerTableProps) {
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
                style={{
                  borderColor: 'var(--color-slate-border)',
                  width: '44%',
                }}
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
                So'm (UZS)
              </th>
            </tr>
            <tr>
              <th
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  width: '14%',
                }}
              >
                Xaridor qarzi
              </th>
              <th
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  width: '14%',
                }}
              >
                Xaridor haqqi
              </th>
              <th
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  width: '14%',
                }}
              >
                Xaridor qarzi
              </th>
              <th
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  width: '14%',
                }}
              >
                Xaridor haqqi
              </th>
            </tr>
          </thead>
          <LedgerTableBody
            loading={loading}
            transactions={transactions}
            onOperationClick={onOperationClick}
          />
          <LedgerTableFooter summary={summary} />
        </table>
      </div>
    </div>
  );
}
