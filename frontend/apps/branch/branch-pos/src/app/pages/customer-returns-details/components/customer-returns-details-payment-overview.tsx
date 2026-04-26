import type { CSSProperties } from 'react';
import type { SaleDocumentDetails } from '../types';
import { formatAmount } from '../utils';

type Props = {
  data: SaleDocumentDetails;
  returnedTotal: number;
  panelStrongStyle: CSSProperties;
  panelStyle: CSSProperties;
};

export function CustomerReturnsDetailsPaymentOverview({
  data,
  returnedTotal,
  panelStrongStyle,
  panelStyle,
}: Props) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        To&apos;lov overview
      </p>
      <div className="rounded-2xl border p-4 md:p-5" style={panelStrongStyle}>
        <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          <Item title="Umumiy summa" value={formatAmount(data.grandTotal, data.currency)} panelStyle={panelStyle} />
          <Item title="Chegirma" value={formatAmount(data.discountTotal, data.currency)} panelStyle={panelStyle} />
          <Item title="To&apos;langan" value={formatAmount(data.paidTotal, data.currency)} panelStyle={panelStyle} />
          <Item title="Qaytarilgan summa" value={formatAmount(returnedTotal, data.currency)} panelStyle={panelStyle} highlight />
        </div>
      </div>
    </div>
  );
}

type ItemProps = {
  title: string;
  value: string;
  panelStyle: CSSProperties;
  highlight?: boolean;
};
function Item({ title, value, panelStyle, highlight }: ItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{title}</p>
      <div className="rounded-xl border px-3 py-2" style={panelStyle}>
        <span style={highlight ? { color: '#ef4444', fontWeight: 700 } : { color: 'var(--color-title)' }}>
          {value}
        </span>
      </div>
    </div>
  );
}
