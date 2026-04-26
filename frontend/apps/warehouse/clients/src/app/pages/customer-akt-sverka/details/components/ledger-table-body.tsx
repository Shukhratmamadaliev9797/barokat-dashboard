import type { ClientFinancialTransactionItem } from '../../../../services/clients.api';
import {
  buildOperationLabel,
  formatDateTime,
  formatMoney,
  getLedgerCellValues,
} from '../utils';

type LedgerTableBodyProps = {
  loading: boolean;
  transactions: ClientFinancialTransactionItem[];
  onOperationClick?: (item: ClientFinancialTransactionItem) => void;
};

export function LedgerTableBody({
  loading,
  transactions,
  onOperationClick,
}: LedgerTableBodyProps) {
  return (
    <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
      {loading ? (
        <tr>
          <td
            colSpan={5}
            className="border px-3 py-8 text-center"
            style={{ borderColor: 'var(--color-slate-border)' }}
          >
            Yuklanmoqda...
          </td>
        </tr>
      ) : transactions.length === 0 ? (
        <tr>
          <td
            colSpan={5}
            className="border px-3 py-8 text-center"
            style={{ borderColor: 'var(--color-slate-border)' }}
          >
            Ma'lumot topilmadi
          </td>
        </tr>
      ) : (
        transactions.map((item) => {
          const values = getLedgerCellValues(item);
          const isOperationClickable =
            typeof onOperationClick === 'function' &&
            Number(item.referenceId ?? 0) > 0;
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
                  disabled={!isOperationClickable}
                  onClick={() => onOperationClick?.(item)}
                  className={
                    isOperationClickable
                      ? 'font-medium text-[var(--color-title)] hover:opacity-80'
                      : 'font-medium text-[var(--color-title)]'
                  }
                >
                  {buildOperationLabel(item)}
                </button>
                <div className="text-xs text-[var(--color-muted)]">
                  {formatDateTime(item.transactionDate)}
                </div>
              </td>
              <td
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  backgroundColor: 'var(--color-panel-strong)',
                }}
              >
                {values.usdDebit != null
                  ? formatMoney(values.usdDebit, 'USD')
                  : ''}
              </td>
              <td
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  backgroundColor: 'var(--color-panel-strong)',
                }}
              >
                {values.usdCredit != null
                  ? formatMoney(values.usdCredit, 'USD')
                  : ''}
              </td>
              <td
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  backgroundColor: 'var(--color-panel-strong)',
                }}
              >
                {values.uzsDebit != null
                  ? formatMoney(values.uzsDebit, 'UZS')
                  : ''}
              </td>
              <td
                className="border px-3 py-2 text-center"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  backgroundColor: 'var(--color-panel-strong)',
                }}
              >
                {values.uzsCredit != null
                  ? formatMoney(values.uzsCredit, 'UZS')
                  : ''}
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
}
