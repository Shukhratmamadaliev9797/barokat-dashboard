import type { CSSProperties } from 'react';
import type { SaleDocumentDetails } from '../types';
import { formatAmount, resolveFromRecord } from '../utils';

type Props = {
  data: SaleDocumentDetails;
  panelStrongStyle: CSSProperties;
  panelStyle: CSSProperties;
};

export function SalesHistoryDetailsPaymentOverview({ data, panelStrongStyle, panelStyle }: Props) {
  const isPartySale = data.partyType !== 'none' && Number(data.partyId ?? 0) > 0;
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        To&apos;lov overview
      </p>
      <div className="rounded-2xl border p-4 md:p-5" style={panelStrongStyle}>
        {isPartySale ? (
          <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
            <Item title="Umumiy summa" value={formatAmount(data.grandTotal, data.currency)} panelStyle={panelStyle} />
            <Item title="Chegirma" value={formatAmount(data.discountTotal, data.currency)} panelStyle={panelStyle} />
            <Item title="Qancha to&apos;landi" value={formatAmount(data.paidTotal, data.currency)} panelStyle={panelStyle} />
            <Item title="Qancha qoldi" value={formatAmount(data.debtTotal, data.currency)} panelStyle={panelStyle} />
            <Item
              title="Muddat"
              value={resolveFromRecord(data, ['paymentDueDate', 'dueDate', 'deadline', 'muddat', 'creditDueDate'])}
              panelStyle={panelStyle}
            />
          </div>
        ) : (
          <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            <Item title="Umumiy mahsulotlar summasi" value={formatAmount(data.subtotal, data.currency)} panelStyle={panelStyle} />
            <Item title="Chegirma" value={formatAmount(data.discountTotal, data.currency)} panelStyle={panelStyle} />
            <Item title="To&apos;landi" value={formatAmount(data.paidTotal, data.currency)} panelStyle={panelStyle} />
          </div>
        )}
      </div>
    </div>
  );
}

type ItemProps = { title: string; value: string; panelStyle: CSSProperties };
function Item({ title, value, panelStyle }: ItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{title}</p>
      <div className="rounded-xl border px-3 py-2" style={panelStyle}>
        <span style={{ color: 'var(--color-title)' }}>{value}</span>
      </div>
    </div>
  );
}
