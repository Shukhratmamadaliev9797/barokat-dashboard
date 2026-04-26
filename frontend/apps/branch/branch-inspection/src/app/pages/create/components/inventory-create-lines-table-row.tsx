import { DeleteIcon, Typography } from '@frontend-nx2/ui';
import type { DraftLine } from '../types/inventory-create.types';
import {
  formatPrice,
  splitCountedByUnit,
} from '../utils/inventory-create.utils';
import {
  inlineEditorStyle,
  splitCellBorderStyle,
} from '../styles/inventory-create.styles';

type Props = {
  index: number;
  line: DraftLine;
  onOpenSearch: (localId: number) => void;
  onRemove: (localId: number) => void;
  onUpdateCounted: (localId: number, counted: number) => void;
};

export function InventoryCreateLinesTableRow({
  index,
  line,
  onOpenSearch,
  onRemove,
  onUpdateCounted,
}: Props) {
  const unitCost = Number(line.unitCost || 0);
  const counted = Number(line.countedQuantity ?? 0);
  const totalStockAmount = (Number(line.systemQuantity ?? 0) * unitCost).toFixed(2);
  const diffQuantity = Number(line.differenceQuantity ?? 0);
  const diffAmount = Number(line.differenceAmount ?? 0);

  const positiveDiffQuantity = diffQuantity > 0 ? diffQuantity : 0;
  const negativeDiffQuantity = diffQuantity < 0 ? Math.abs(diffQuantity) : 0;
  const positiveDiffAmount = diffAmount > 0 ? diffAmount.toFixed(2) : '0.00';
  const negativeDiffAmount = diffAmount < 0 ? Math.abs(diffAmount).toFixed(2) : '0.00';

  const { qadoq: qadoqValue, kg: kgValue, dona: donaValue } = splitCountedByUnit(
    line.unit,
    counted,
  );

  return (
    <tr className="border-b" style={{ borderColor: 'var(--color-slate-border)' }}>
      <td className="px-4 py-3"><Typography variant="label" tone="title">{index + 1}</Typography></td>
      <td className="px-4 py-3"><Typography variant="label" tone="title">{line.code || '-'}</Typography></td>
      <td className="px-4 py-3">
        <button type="button" className="w-full text-left" onClick={() => onOpenSearch(line.localId)}>
          <Typography variant="label" tone="title">{line.title || 'Mahsulot tanlang'}</Typography>
          <Typography variant="caption" tone="muted">{line.code ? `Kod: ${line.code}` : 'Qidirish uchun bosing'}</Typography>
        </button>
      </td>
      <td className="px-4 py-3"><Typography variant="label" tone="title">{line.unit || '-'}</Typography></td>
      <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{line.systemQuantity}</Typography></td>
      <td className="px-4 py-3 text-right"><Typography variant="label" tone="title">{line.incomingCount}</Typography></td>
      <td className="px-4 py-3 text-right">
        <input
          type="number"
          min={0}
          value={line.countedQuantity}
          disabled={!line.bookVariantId}
          className="h-9 w-full rounded-none border-0 bg-transparent px-0 text-right text-sm outline-none"
          style={inlineEditorStyle}
          onChange={(event) => onUpdateCounted(line.localId, Math.max(0, Number(event.target.value || 0)))}
        />
      </td>
      <td className="px-4 py-3 text-right">
        <Typography
          variant="label"
          tone="title"
          className="tabular-nums"
        >
          {qadoqValue}
        </Typography>
      </td>
      <td className="px-4 py-3 text-right"><Typography variant="label" tone="title" className="tabular-nums">{kgValue}</Typography></td>
      <td className="px-4 py-3 text-right"><Typography variant="label" tone="title" className="tabular-nums">{donaValue}</Typography></td>
      <td className="px-4 py-3 text-right"><Typography variant="label" tone="title" className="font-semibold tabular-nums">{formatPrice(line.unitCost)}</Typography></td>
      <td className="px-4 py-3 text-right"><Typography variant="label" tone="title" className="font-semibold tabular-nums">{formatPrice(totalStockAmount)}</Typography></td>
      <td className="px-0 py-0 text-right">
        <div className="grid grid-rows-2">
          <div className="flex justify-end border-b px-4 py-2" style={splitCellBorderStyle}><Typography variant="label" tone="title" className="text-blue-400 font-semibold tabular-nums">{positiveDiffQuantity}</Typography></div>
          <div className="flex justify-end px-4 py-2"><Typography variant="label" tone="title" className="text-blue-400 font-semibold tabular-nums">{formatPrice(positiveDiffAmount)}</Typography></div>
        </div>
      </td>
      <td className="px-0 py-0 text-right">
        <div className="grid grid-rows-2">
          <div className="flex justify-end border-b px-4 py-2" style={splitCellBorderStyle}><Typography variant="label" tone="title" className="text-red-400 font-semibold tabular-nums">{negativeDiffQuantity}</Typography></div>
          <div className="flex justify-end px-4 py-2"><Typography variant="label" tone="title" className="text-red-400 font-semibold tabular-nums">{formatPrice(negativeDiffAmount)}</Typography></div>
        </div>
      </td>
      <td className="px-4 py-3 text-center">
        <button
          type="button"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
          style={{ borderColor: 'var(--color-slate-border)', color: 'var(--color-danger, #ef4444)' }}
          onClick={() => onRemove(line.localId)}
          aria-label="Qatorni o'chirish"
          title="Qatorni o'chirish"
        >
          <DeleteIcon size={14} />
        </button>
      </td>
    </tr>
  );
}
