import { Card, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import type { DraftLine } from '../types';
import { formatMoney } from '../utils';

type Props = {
  draftLines: DraftLine[];
  inputStyle: CSSProperties;
  removeLine: (bookVariantId: number) => void;
  stepLineQuantity: (bookVariantId: number, delta: number) => void;
  updateLineQuantity: (bookVariantId: number, value: string) => void;
};

export function BranchReplenishmentSelectedLines({
  draftLines,
  inputStyle,
  removeLine,
  stepLineQuantity,
  updateLineQuantity,
}: Props) {
  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">Tanlangan mahsulotlar</Typography>
      <Card className="space-y-3 p-3" style={inputStyle}>
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: 'var(--color-slate-border)' }}>
          <table className="min-w-full text-sm">
            <thead style={{ backgroundColor: 'var(--color-panel)' }}>
              <tr>
                {['Mahsulot', 'Narx', 'Miqdor', 'Umumiy narx', 'Action'].map((header) => (
                  <th key={header} className={`px-3 py-2 ${header === 'Mahsulot' ? 'text-left' : 'text-right'}`}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {draftLines.length === 0 ? (
                <tr><td className="px-3 py-3 text-center text-xs" colSpan={5}>Qator qo&apos;shilmagan</td></tr>
              ) : (
                draftLines.map((line) => (
                  <tr key={line.bookVariantId} className="border-t" style={{ borderColor: 'var(--color-slate-border)' }}>
                    <td className="px-3 py-2">{line.title}</td>
                    <td className="px-3 py-2 text-right">{formatMoney(line.unitPrice)}</td>
                    <td className="px-3 py-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <QtyButton inputStyle={inputStyle} onClick={() => stepLineQuantity(line.bookVariantId, -1)}>-</QtyButton>
                        <input
                          type="number"
                          min={1}
                          max={Math.max(1, Math.trunc(line.availableStock))}
                          step={1}
                          value={line.requestedQuantity}
                          onChange={(event) => updateLineQuantity(line.bookVariantId, event.target.value)}
                          className="h-9 w-20 rounded-lg border px-2 text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          style={inputStyle}
                        />
                        <QtyButton inputStyle={inputStyle} onClick={() => stepLineQuantity(line.bookVariantId, 1)}>+</QtyButton>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-right">{formatMoney(line.unitPrice * line.requestedQuantity)}</td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        aria-label="O'chirish"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
                        style={{ borderColor: 'var(--color-red)', color: 'var(--color-red)', backgroundColor: 'transparent' }}
                        onClick={() => removeLine(line.bookVariantId)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                          <path d="M4 7h16M9 7V5h6v2m-8 0 1 12h8l1-12M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function QtyButton({
  children,
  inputStyle,
  onClick,
}: {
  children: string;
  inputStyle: CSSProperties;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={children === '+' ? "Miqdorni oshirish" : 'Miqdorni kamaytirish'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm"
      style={inputStyle}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
