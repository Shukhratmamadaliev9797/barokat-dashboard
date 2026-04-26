import type { CSSProperties } from 'react';
import type { SaleDocumentDetails } from '../types';
import { formatAmount, priceTierLabel } from '../utils';

type Props = {
  data: SaleDocumentDetails;
  panelStrongStyle: CSSProperties;
};

export function CustomerReturnsDetailsLinesTable({ data, panelStrongStyle }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
          Mahsulotlar ro&apos;yxati
        </p>
        <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
          Jami qator: {data.lines.length}
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border" style={panelStrongStyle}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse">
            <thead style={{ backgroundColor: 'var(--color-panel)' }}>
              <tr>
                {['#', 'Mahsulot', 'Narx turi', 'Miqdor', 'Narx', 'Chegirma', 'Jami'].map((item) => (
                  <th key={item} className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--color-muted)' }}>{item}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.lines.length === 0 ? (
                <tr className="border-t" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <td className="px-4 py-6 text-sm" colSpan={7}>
                    <span style={{ color: 'var(--color-muted)' }}>Qatorlar topilmadi</span>
                  </td>
                </tr>
              ) : (
                data.lines.map((line, index) => (
                  <tr key={line.id} className="border-t" style={{ borderColor: 'var(--color-slate-border)' }}>
                    <Cell>{String(index + 1)}</Cell>
                    <Cell>{line.titleSnapshot || `Variant #${line.bookVariantId}`}</Cell>
                    <Cell>{priceTierLabel(line.priceTier)}</Cell>
                    <Cell>{String(line.quantity)}</Cell>
                    <Cell>{formatAmount(line.unitPrice, data.currency)}</Cell>
                    <Cell>{formatAmount(line.lineDiscount, data.currency)}</Cell>
                    <Cell>{formatAmount(line.lineTotal, data.currency)}</Cell>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Cell({ children }: { children: string }) {
  return (
    <td className="px-4 py-3 text-sm" style={{ color: 'var(--color-title)' }}>
      {children}
    </td>
  );
}
