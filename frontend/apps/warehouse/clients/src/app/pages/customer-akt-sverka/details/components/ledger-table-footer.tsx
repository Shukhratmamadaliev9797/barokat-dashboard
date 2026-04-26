import type { LedgerSummary } from '../types';
import { formatMoney } from '../utils';

type LedgerTableFooterProps = {
  summary: LedgerSummary | null;
};

export function LedgerTableFooter({ summary }: LedgerTableFooterProps) {
  return (
    <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
      <tr>
        <td
          className="border px-3 py-2 text-right font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          Davr bo'yicha aylanma
        </td>
        <td
          className="border px-3 py-2 text-center font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          {formatMoney(summary?.usd.debit ?? 0, 'USD')}
        </td>
        <td
          className="border px-3 py-2 text-center font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          {formatMoney(summary?.usd.credit ?? 0, 'USD')}
        </td>
        <td
          className="border px-3 py-2 text-center font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          {formatMoney(summary?.uzs.debit ?? 0, 'UZS')}
        </td>
        <td
          className="border px-3 py-2 text-center font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          {formatMoney(summary?.uzs.credit ?? 0, 'UZS')}
        </td>
      </tr>
      <tr>
        <td
          className="border px-3 py-2 text-right font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          Oxirgi holat
        </td>
        <td
          colSpan={2}
          className="border px-3 py-2 text-center font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          {formatBalanceLabel(summary?.usd.balance ?? 0, 'USD')}
        </td>
        <td
          colSpan={2}
          className="border px-3 py-2 text-center font-semibold"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          {formatBalanceLabel(summary?.uzs.balance ?? 0, 'UZS')}
        </td>
      </tr>
    </tfoot>
  );
}

function formatBalanceLabel(balance: number, currency: 'USD' | 'UZS') {
  const amount = Math.abs(Number(balance ?? 0));
  const value = formatMoney(amount, currency);
  if (balance > 0) return `Xaridor qarzi: ${value}`;
  if (balance < 0) return `Xaridor haqqi: ${value}`;
  return `Xaridor qarzi: ${value}`;
}
