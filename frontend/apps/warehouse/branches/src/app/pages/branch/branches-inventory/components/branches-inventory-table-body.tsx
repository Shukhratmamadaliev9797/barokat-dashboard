import type { ReactNode } from 'react';
import type { InventoryRow } from '../types';
import { formatMoney } from '../utils';

type Props = {
  rows: InventoryRow[];
  loading: boolean;
  error: string;
};

export function BranchesInventoryTableBody({ rows, loading, error }: Props) {
  if (loading) return <StateRow tone="muted">Yuklanmoqda...</StateRow>;
  if (error) return <StateRow tone="warning">{error}</StateRow>;
  if (rows.length === 0) {
    return <StateRow tone="muted">Hozircha yetkazilgan inventar topilmadi</StateRow>;
  }

  return (
    <tbody>
      {rows.map((row, index) => (
        <tr key={row.id} className="transition hover:brightness-110">
          <Cell>{String(index + 1)}</Cell>
          <Cell>{row.productName}</Cell>
          <Cell align="right">{formatMoney(Number(row.onHandQuantity || 0))}</Cell>
          <Cell align="right">
            {formatMoney(Number(row.warehousePurchasePrice || 0))}
          </Cell>
          <Cell align="right">
            {row.sellingPrice == null ? (
              <span className="text-xs opacity-65">-</span>
            ) : (
              formatMoney(Number(row.sellingPrice))
            )}
          </Cell>
          <Cell align="center">
            <span className="text-xs opacity-65">-</span>
          </Cell>
        </tr>
      ))}
    </tbody>
  );
}

type CellProps = {
  children: ReactNode;
  align?: 'left' | 'right' | 'center';
};

function Cell({ children, align = 'left' }: CellProps) {
  return (
    <td
      className="px-4 py-3 text-sm"
      style={{
        textAlign: align,
        color: 'var(--color-title)',
        borderBottom: '1px solid var(--color-slate-border)',
      }}
    >
      {children}
    </td>
  );
}

type StateRowProps = {
  children: string;
  tone: 'muted' | 'warning';
};

function StateRow({ children, tone }: StateRowProps) {
  const color =
    tone === 'warning' ? 'var(--color-orange)' : 'var(--color-text-muted)';

  return (
    <tbody>
      <tr>
        <td
          colSpan={6}
          className="px-4 py-4 text-sm"
          style={{
            color,
            borderBottom: '1px solid var(--color-slate-border)',
          }}
        >
          {children}
        </td>
      </tr>
    </tbody>
  );
}
