import { InfoListTable, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { DraftLine } from '../types';
import { formatMoney } from '../utils';

type Props = {
  inputStyle: React.CSSProperties;
  draftLines: DraftLine[];
  removeLine: (bookVariantId: number) => void;
  stepLineQuantity: (bookVariantId: number, delta: number) => void;
  updateLineQuantity: (bookVariantId: number, value: string) => void;
  updateLineBranchSalePrice: (bookVariantId: number, value: string) => void;
};

export function BranchReplenishmentSelectedLines({
  inputStyle,
  draftLines,
  removeLine,
  stepLineQuantity,
  updateLineQuantity,
  updateLineBranchSalePrice,
}: Props) {
  const columns: InfoListTableColumn<DraftLine>[] = [
    {
      key: 'title',
      header: 'Mahsulot',
      renderCell: (line) => (
        <Typography as="span" variant="label" tone="title">
          {line.title}
        </Typography>
      ),
    },
    {
      key: 'remainingStock',
      header: 'Qoldiq',
      renderCell: (line) => Math.max(0, Number(line.availableStock || 0) - Number(line.requestedQuantity || 0)),
    },
    {
      key: 'qty',
      header: 'Miqdor',
      renderCell: (line) => (
        <div
          className="flex h-9 w-[132px] items-center overflow-hidden rounded-md border"
          style={inputStyle}
        >
          <button
            type="button"
            aria-label="Miqdorni kamaytirish"
            className="flex h-full w-9 items-center justify-center border-r text-sm"
            style={{ borderColor: 'var(--color-slate-border)' }}
            onClick={() => stepLineQuantity(line.bookVariantId, -1)}
          >
            -
          </button>
          <input
            type="number"
            min={1}
            max={Math.max(1, Math.trunc(line.availableStock))}
            step={1}
            value={line.requestedQuantity}
            onChange={(event) => updateLineQuantity(line.bookVariantId, event.target.value)}
            className="h-full w-full [appearance:textfield] border-none bg-transparent px-2 text-center text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button
            type="button"
            aria-label="Miqdorni oshirish"
            className="flex h-full w-9 items-center justify-center border-l text-sm"
            style={{ borderColor: 'var(--color-slate-border)' }}
            onClick={() => stepLineQuantity(line.bookVariantId, 1)}
          >
            +
          </button>
        </div>
      ),
    },
    {
      key: 'unitPrice',
      header: "O'tkazma narx",
      renderCell: (line) => (
        <input
          type="number"
          min={0}
          value={line.unitPrice}
          readOnly
          className="focus-accent h-9 w-[160px] rounded-md border px-2 text-sm outline-none"
          style={inputStyle}
          placeholder="Ulgurji narx"
        />
      ),
    },
    {
      key: 'branchSaleUnitPrice',
      header: 'Sotish narxi',
      renderCell: (line) => (
        <input
          type="number"
          min={0}
          value={line.branchSaleUnitPrice}
          className="focus-accent h-9 w-[160px] rounded-md border px-2 text-sm outline-none"
          style={inputStyle}
          placeholder="Sotish narxi"
          onChange={(event) => updateLineBranchSalePrice(line.bookVariantId, event.target.value)}
        />
      ),
    },
    {
      key: 'lineTotal',
      header: 'Umumiy (sotish)',
      renderCell: (line) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(line.branchSaleUnitPrice * line.requestedQuantity)}
        </Typography>
      ),
    },
    {
      key: 'action',
      header: 'Amal',
      renderCell: (line) => (
        <button
          type="button"
          aria-label="O'chirish"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
          style={{ ...inputStyle, borderColor: '#ef4444', color: '#ef4444' }}
          onClick={() => removeLine(line.bookVariantId)}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 7h16M9 7V5h6v2m-8 0 1 12h8l1-12M10 11v6M14 11v6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        Tanlangan mahsulotlar <span className="text-red-500">*</span>
      </Typography>
      <InfoListTable
        columns={columns}
        rows={draftLines}
        rowKey={(line) => line.bookVariantId}
        emptyLabel="Qator qo‘shilmagan"
        showCodeColumn={false}
        showOrderColumn={true}
        usePagination={false}
      />
      <div className="flex justify-end">
        <Typography variant="label" tone="title">
          Jami: {formatMoney(draftLines.reduce((sum, line) => sum + line.branchSaleUnitPrice * line.requestedQuantity, 0))}
        </Typography>
      </div>
    </div>
  );
}
