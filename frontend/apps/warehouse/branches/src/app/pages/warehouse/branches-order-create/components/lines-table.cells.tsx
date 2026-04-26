import {
  formatMoneyInputByCurrency,
  parseMoneyInputByCurrency,
} from '@frontend-nx2/ui';
import type { EditableOrderLine } from '../../branches-order-details/types';

type QuantityCellProps = {
  line: EditableOrderLine;
  mode: 'order' | 'transfer';
  panelStyle: Record<string, string>;
  onUpdateRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
};

export function BranchesOrderQuantityCell({
  line,
  mode,
  panelStyle,
  onUpdateRow,
}: QuantityCellProps) {
  const quantityValue = Number(line.quantity || 0);
  const hasSourceStock = line.sourceStock != null && line.sourceStock !== '';
  const maxQuantity = hasSourceStock
    ? Math.max(0, Number(line.sourceStock || '0'))
    : Number.POSITIVE_INFINITY;

  const clampQuantity = (value: number) =>
    Math.max(0, Math.min(value, maxQuantity));

  return (
    <div
      className="flex h-9 w-[132px] items-center overflow-hidden rounded-md border"
      style={panelStyle}
    >
      <button
        type="button"
        className="flex h-full w-9 items-center justify-center border-r text-sm"
        style={{ borderColor: 'var(--color-slate-border)' }}
        onClick={() =>
          onUpdateRow(line.id, 'quantity', String(clampQuantity(quantityValue - 1)))
        }
      >
        -
      </button>
      <input
        type="number"
        min={0}
        max={mode === 'transfer' ? maxQuantity : undefined}
        value={line.quantity}
        onChange={(event) => {
          const rawValue = event.target.value;
          const parsed = Number(rawValue);
          if (!Number.isFinite(parsed)) {
            onUpdateRow(line.id, 'quantity', '0');
            return;
          }
          onUpdateRow(line.id, 'quantity', String(clampQuantity(parsed)));
        }}
        className="h-full w-full [appearance:textfield] border-none bg-transparent px-2 text-center text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        placeholder="0"
      />
      <button
        type="button"
        className="flex h-full w-9 items-center justify-center border-l text-sm"
        style={{ borderColor: 'var(--color-slate-border)' }}
        onClick={() =>
          onUpdateRow(line.id, 'quantity', String(clampQuantity(quantityValue + 1)))
        }
      >
        +
      </button>
    </div>
  );
}

type PriceCellProps = {
  line: EditableOrderLine;
  mode: 'order' | 'transfer';
  panelStyle: Record<string, string>;
  onUpdateRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
};

export function BranchesOrderPriceCell({
  line,
  mode,
  panelStyle,
  onUpdateRow,
}: PriceCellProps) {
  if (mode === 'transfer') {
    return (
      <input
        type="text"
        value={formatMoneyInputByCurrency(line.salePrice || '', 'UZS', 2)}
        onChange={(event) => {
          const rawParsed = parseMoneyInputByCurrency(event.target.value);
          const parsed = Number.isFinite(rawParsed) ? Math.max(0, rawParsed) : 0;
          onUpdateRow(line.id, 'salePrice', String(parsed));
        }}
        className="focus-accent h-9 w-[160px] rounded-md border px-2 text-sm outline-none"
        style={panelStyle}
        placeholder="Kirim narxi"
      />
    );
  }

  return (
    <input
      type="number"
      min={0}
      value={line.salePrice}
      readOnly
      className="focus-accent h-9 w-[160px] rounded-md border px-2 text-sm outline-none"
      style={panelStyle}
      placeholder="Ulgurji narx"
    />
  );
}

type RemoveButtonProps = {
  line: EditableOrderLine;
  panelStyle: Record<string, string>;
  onRemoveRow: (id: number) => void;
};

export function BranchesOrderRemoveRowButton({
  line,
  panelStyle,
  onRemoveRow,
}: RemoveButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onRemoveRow(line.id)}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
      style={{
        ...panelStyle,
        borderColor: '#ef4444',
        color: '#ef4444',
      }}
      aria-label="O'chirish"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M19 6l-1 14H6L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
      </svg>
    </button>
  );
}
