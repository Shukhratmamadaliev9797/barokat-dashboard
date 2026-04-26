import { Card, Typography } from '@frontend-nx2/ui';
import { panelStrongStyle } from '../../details/styles/inventory-details.styles';
import type {
  DraftLine,
  InventoryTableTotals,
} from '../types/inventory-create.types';
import { InventoryCreateLinesTableFooter } from './inventory-create-lines-table-footer';
import { InventoryCreateLinesTableHeader } from './inventory-create-lines-table-header';
import { InventoryCreateLinesTableRow } from './inventory-create-lines-table-row';

type Props = {
  lines: DraftLine[];
  totals: InventoryTableTotals;
  onOpenSearch: (localId: number) => void;
  onRemove: (localId: number) => void;
  onUpdateCounted: (localId: number, counted: number) => void;
};

export function InventoryCreateLinesTable({
  lines,
  totals,
  onOpenSearch,
  onRemove,
  onUpdateCounted,
}: Props) {
  return (
    <Card
      className="overflow-hidden p-0"
      style={{ ...panelStrongStyle, paddingTop: 0, paddingBottom: 0, gap: 0 }}
    >
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm [&_tbody_td]:border-r [&_tbody_td]:[border-color:var(--color-slate-border)] [&_tbody_td:last-child]:border-r-0 [&_tfoot_td]:border-r [&_tfoot_td]:[border-color:var(--color-slate-border)] [&_tfoot_td:last-child]:border-r-0">
          <InventoryCreateLinesTableHeader />
          <tbody>
            {lines.length === 0 ? (
              <tr>
                <td colSpan={15} className="px-4 py-6">
                  <Typography variant="p" tone="muted">
                    Jadval bo'sh. Yangi qator qo'shing.
                  </Typography>
                </td>
              </tr>
            ) : (
              lines.map((line, index) => (
                <InventoryCreateLinesTableRow
                  key={line.localId}
                  index={index}
                  line={line}
                  onOpenSearch={onOpenSearch}
                  onRemove={onRemove}
                  onUpdateCounted={onUpdateCounted}
                />
              ))
            )}
          </tbody>
          <InventoryCreateLinesTableFooter totals={totals} />
        </table>
      </div>
    </Card>
  );
}
