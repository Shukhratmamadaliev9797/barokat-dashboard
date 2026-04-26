import { Card, DeleteIcon, Typography } from '@frontend-nx2/ui';
import type { ReturnLine, SupplierReturnCreatePageProps } from '../types';
import {
  formatPrice,
  formatRoundedNumber,
  formatUnitLabel,
  supplierReturnTableStyles,
  toNumber,
} from '../utils';

export function SupplierReturnCreateLinesTable({
  controller,
}: SupplierReturnCreatePageProps) {
  const styles = supplierReturnTableStyles;
  const headerCellLast = { ...styles.headerCell, borderRightWidth: 0 };

  return (
    <Card
      className="overflow-hidden p-0"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel-strong)',
        paddingTop: 0,
        paddingBottom: 0,
        gap: 0,
      }}
    >
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed border-collapse text-sm [&_thead_th]:border-r [&_thead_th]:[border-color:var(--color-slate-border)] [&_thead_th:last-child]:border-r-0 [&_tbody_td]:border-r [&_tbody_td]:[border-color:var(--color-slate-border)] [&_tbody_td:last-child]:border-r-0 [&_tfoot_td]:border-r [&_tfoot_td]:[border-color:var(--color-slate-border)] [&_tfoot_td:last-child]:border-r-0">
          <colgroup>
            <col style={{ width: '4%' }} />
            <col style={{ width: '30%' }} />
            <col style={{ width: '10%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '15%' }} />
            <col style={{ width: '28%' }} />
            <col style={{ width: '6%' }} />
          </colgroup>
          <thead
            style={{
              borderTop: '1px solid var(--color-slate-border)',
              borderBottom: '1px solid var(--color-slate-border)',
            }}
          >
            <tr style={styles.headerRow}>
              <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={styles.headerCell}>N</th>
              <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={styles.headerCell}>Mahsulot</th>
              <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={styles.headerCell}>O&apos;lchov birligi</th>
              <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={styles.headerCell}>Qoldiq</th>
              <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={styles.headerCell}>Miqdor</th>
              <th className="px-4 pt-2 pb-1 text-left" style={styles.headerCell}>Narx</th>
              <th rowSpan={2} className="px-4 pt-2 pb-1 text-left align-top" style={headerCellLast}>Amal</th>
            </tr>
            <tr
              style={{
                ...styles.headerRow,
                borderTop: '1px solid var(--color-slate-border)',
              }}
            >
              <th className="px-4 py-1 text-left" style={styles.headerCell}>
                Umumiy summasi
              </th>
            </tr>
          </thead>
          <tbody>
            {controller.lines.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6">
                  <Typography variant="p" tone="muted">
                    Jadval bo&apos;sh. Yangi qator qo&apos;shing.
                  </Typography>
                </td>
              </tr>
            ) : (
              controller.lines.map((line, index) => (
                <SupplierReturnLineRow
                  key={line.id}
                  line={line}
                  index={index}
                  selectedSupplierId={controller.selectedSupplierId}
                  onOpenSearch={controller.openSearch}
                  onUpdateLine={controller.updateLine}
                  onRemoveLine={controller.removeLine}
                />
              ))
            )}
          </tbody>
          <tfoot style={styles.footer}>
            <tr>
              <td className="px-4 py-3" style={styles.bodyCell}>
                <Typography variant="label" tone="title" className="font-semibold">Jami</Typography>
              </td>
              <td className="px-4 py-3" style={styles.bodyCell}><Typography variant="label" tone="muted">-</Typography></td>
              <td className="px-4 py-3" style={styles.bodyCell}><Typography variant="label" tone="muted">-</Typography></td>
              <td className="px-4 py-3" style={styles.bodyCell}><Typography variant="label" tone="muted">-</Typography></td>
              <td className="px-4 py-3 text-left" style={styles.bodyCell}>
                <Typography variant="label" tone="title" className="font-semibold tabular-nums">
                  {formatRoundedNumber(controller.totalQty)}
                </Typography>
              </td>
              <td className="px-0 py-0 text-left" style={styles.bodyCell}>
                <div className="grid grid-rows-2">
                  <div className="flex justify-start border-b px-4 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
                    <Typography variant="label" tone="muted">-</Typography>
                  </div>
                  <div className="flex justify-start px-4 py-2">
                    <Typography variant="label" tone="title" className="font-semibold tabular-nums text-[13px]">
                      {formatPrice(controller.total)}
                    </Typography>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-left" style={styles.bodyCellLast}>
                <Typography variant="label" tone="muted">-</Typography>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  );
}

function SupplierReturnLineRow({
  line,
  index,
  selectedSupplierId,
  onOpenSearch,
  onUpdateLine,
  onRemoveLine,
}: {
  line: ReturnLine;
  index: number;
  selectedSupplierId: string;
  onOpenSearch: (lineId: number) => void;
  onUpdateLine: (id: number, patch: Partial<ReturnLine>) => void;
  onRemoveLine: (id: number) => void;
}) {
  const styles = supplierReturnTableStyles;
  return (
    <tr className="border-b" style={{ borderColor: 'var(--color-slate-border)' }}>
      <td className="px-4 py-3" style={styles.bodyCell}><Typography variant="label" tone="title">{index + 1}</Typography></td>
      <td className="px-4 py-3" style={styles.bodyCell}>
        <button type="button" onClick={() => onOpenSearch(line.id)} className="block w-full text-left">
          <Typography variant="label" tone="title" className="block truncate">
            {line.product || (selectedSupplierId ? 'Mahsulot tanlang' : "Avval ta'minotchini tanlang")}
          </Typography>
        </button>
      </td>
      <td className="px-4 py-3" style={styles.bodyCell}><Typography variant="label" tone="title">{line.unit}</Typography></td>
      <td className="px-4 py-3 text-left" style={styles.bodyCell}>
        <Typography variant="label" tone="title">{formatRoundedNumber(line.stock)} {formatUnitLabel(line.unit)}</Typography>
      </td>
      <td className="px-4 py-3 text-left" style={styles.bodyCell}>
        <input
          value={line.qty}
          onChange={(e) => onUpdateLine(line.id, { qty: e.target.value.replace(/[^\d]/g, '') })}
          className="h-8 w-full rounded-none border-0 bg-transparent px-0 text-left text-sm outline-none"
          style={styles.inlineEditor}
        />
      </td>
      <td className="px-0 py-0 text-left" style={styles.bodyCell}>
        <div className="grid grid-rows-2">
          <div className="flex justify-start border-b px-4 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
            <input
              value={line.price}
              onChange={(e) => onUpdateLine(line.id, { price: e.target.value.replace(/[^\d.,]/g, '') })}
              className="h-8 w-full rounded-none border-0 bg-transparent px-2 text-left text-sm font-semibold tabular-nums outline-none"
              style={styles.inlineEditor}
            />
          </div>
          <div className="flex justify-start px-4 py-2">
            <Typography variant="label" tone="title" className="font-semibold tabular-nums text-[13px]">
              {formatPrice(toNumber(line.qty) * toNumber(line.price))}
            </Typography>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-left" style={styles.bodyCellLast}>
        <button
          type="button"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
          style={{ borderColor: 'var(--color-slate-border)', color: 'var(--color-danger, #ef4444)' }}
          onClick={() => onRemoveLine(line.id)}
          aria-label="Qatorni o'chirish"
          title="Qatorni o'chirish"
        >
          <DeleteIcon size={14} />
        </button>
      </td>
    </tr>
  );
}
