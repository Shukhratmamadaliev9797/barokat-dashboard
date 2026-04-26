import type { CSSProperties } from 'react';
import type { SaleDocumentDetails } from '../types';
import { formatDateTime, resolveFromRecord, statusLabel } from '../utils';

type Props = {
  data: SaleDocumentDetails;
  panelStrongStyle: CSSProperties;
  panelStyle: CSSProperties;
};

export function CustomerReturnsDetailsSaleInfo({
  data,
  panelStrongStyle,
  panelStyle,
}: Props) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        Savdo ma&apos;lumoti
      </p>
      <div className="rounded-2xl border p-4 md:p-5" style={panelStrongStyle}>
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: `repeat(${data.currency === 'USD' ? 6 : 5}, minmax(0, 1fr))`,
          }}
        >
          <InfoCard title="Savdo ID" value={data.documentNumber || `SAL-${data.id}`} panelStyle={panelStyle} />
          <InfoCard title="Holati" value={statusLabel(data.status)} panelStyle={panelStyle} />
          <InfoCard title="Sotilgan sana" value={formatDateTime(data.createdAt)} panelStyle={panelStyle} />
          <InfoCard
            title="Sotuvchi"
            value={resolveFromRecord(data, ['sellerName', 'sellerFullName', 'createdByName', 'confirmedBy'])}
            panelStyle={panelStyle}
          />
          <InfoCard title="Valyuta" value={data.currency} panelStyle={panelStyle} />
          {data.currency === 'USD' ? (
            <InfoCard title="Valyuta kursi" value={String(data.exchangeRate)} panelStyle={panelStyle} />
          ) : null}
        </div>
      </div>
    </div>
  );
}

type InfoCardProps = { title: string; value: string; panelStyle: CSSProperties };
function InfoCard({ title, value, panelStyle }: InfoCardProps) {
  return (
    <div className="rounded-xl border p-3" style={panelStyle}>
      <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
        {title}
      </p>
      <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        {value}
      </p>
    </div>
  );
}
