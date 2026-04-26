import { Typography } from '@frontend-nx2/ui';
import type {
  ReplenishmentRequestLineResponse,
  VariantSnapshot,
} from '../types/branch-replenishment-request-details.types';
import { formatMoney, toNumber } from '../utils';

type Props = {
  lines: ReplenishmentRequestLineResponse[];
  variantSnapshotById: Record<number, VariantSnapshot>;
};

const panelStrongStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel-strong)',
  color: 'var(--color-title)',
} as const;

const panelStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export function BranchReplenishmentRequestDetailsLinesTable({
  lines,
  variantSnapshotById,
}: Props) {
  return (
    <div className="rounded-xl border p-4" style={panelStrongStyle}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <Typography variant="label" tone="title">
          Mahsulotlar ro&apos;yxati
        </Typography>
        <Typography variant="caption" tone="muted">
          So&apos;rov qilingan qatorlar
        </Typography>
      </div>

      <div className="overflow-hidden rounded-lg border" style={panelStyle}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse">
            <thead style={{ backgroundColor: 'var(--color-panel-strong)' }}>
              <tr>
                {['#', 'Mahsulot', 'Narx', 'Miqdor', 'Jami'].map(
                  (title, index) => (
                    <th
                      key={title}
                      className={`px-3 py-3 text-sm font-semibold ${
                        index >= 2 ? 'text-right' : 'text-left'
                      }`}
                      style={{
                        color: 'var(--color-text-muted)',
                        borderBottom: '1px solid var(--color-slate-border)',
                      }}
                    >
                      {title}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {lines.length ? (
                lines.map((line, index) => {
                  const snapshot = variantSnapshotById[line.bookVariantId];
                  const price = snapshot?.unitPrice ?? 0;
                  const qty = toNumber(line.requestedQuantity);
                  return (
                    <tr key={line.id} className="transition hover:brightness-110">
                      <Cell>{String(index + 1)}</Cell>
                      <Cell>
                        {snapshot?.title || `Variant #${line.bookVariantId}`}
                      </Cell>
                      <Cell right>{formatMoney(price)}</Cell>
                      <Cell right>{String(qty)}</Cell>
                      <Cell right>{formatMoney(price * qty)}</Cell>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    className="px-3 py-4 text-center text-sm"
                    colSpan={5}
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Mahsulot qatori topilmadi
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

type CellProps = {
  children: string;
  right?: boolean;
};

function Cell({ children, right = false }: CellProps) {
  return (
    <td
      className={`px-3 py-3 text-sm ${right ? 'text-right' : ''}`.trim()}
      style={{
        color: 'var(--color-title)',
        borderBottom: '1px solid var(--color-slate-border)',
      }}
    >
      {children}
    </td>
  );
}
