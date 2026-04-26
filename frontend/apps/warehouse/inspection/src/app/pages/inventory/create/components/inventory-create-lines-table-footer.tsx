import { Typography } from '@frontend-nx2/ui';
import type { InventoryTableTotals } from '../types/inventory-create.types';
import {
  footerStyle,
  splitCellBorderStyle,
} from '../styles/inventory-create.styles';
import { formatPrice, formatQty } from '../utils/inventory-create.utils';

type Props = {
  totals: InventoryTableTotals;
};

export function InventoryCreateLinesTableFooter({ totals }: Props) {
  return (
    <tfoot style={footerStyle}>
      <tr>
        <td className="px-4 py-3"><Typography variant="label" tone="title" className="font-semibold">Jami</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="muted">-</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="muted">-</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="muted">-</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{formatQty(totals.systemQuantity, 0)}</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{formatQty(totals.incomingCount, 0)}</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{formatQty(totals.countedQuantity, 0)}</Typography></td>
        <td className="px-4 py-3 text-right">
          <Typography variant="label" tone="title">{formatQty(totals.qadoq, 0)}</Typography>
        </td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{formatQty(totals.kg, 3)}</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{formatQty(totals.dona, 0)}</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title" className="font-semibold tabular-nums">{formatPrice(totals.avgIncomingPrice)}</Typography></td>
        <td className="px-4 py-3 text-right"><Typography variant="label" tone="title" className="font-semibold tabular-nums">{formatPrice(totals.stockAmount)}</Typography></td>
        <td className="px-0 py-0 text-right">
          <div className="grid grid-rows-2">
            <div className="flex justify-end border-b px-4 py-2" style={splitCellBorderStyle}><Typography variant="label" tone="title" className="text-blue-400 font-semibold tabular-nums">{formatQty(totals.positiveDiffQty, 0)}</Typography></div>
            <div className="flex justify-end px-4 py-2"><Typography variant="label" tone="title" className="text-blue-400 font-semibold tabular-nums">{formatPrice(totals.positiveDiffAmount)}</Typography></div>
          </div>
        </td>
        <td className="px-0 py-0 text-right">
          <div className="grid grid-rows-2">
            <div className="flex justify-end border-b px-4 py-2" style={splitCellBorderStyle}><Typography variant="label" tone="title" className="text-red-400 font-semibold tabular-nums">{formatQty(totals.negativeDiffQty, 0)}</Typography></div>
            <div className="flex justify-end px-4 py-2"><Typography variant="label" tone="title" className="text-red-400 font-semibold tabular-nums">{formatPrice(totals.negativeDiffAmount)}</Typography></div>
          </div>
        </td>
        <td className="px-4 py-3 text-center"><Typography variant="label" tone="muted">-</Typography></td>
      </tr>
    </tfoot>
  );
}
