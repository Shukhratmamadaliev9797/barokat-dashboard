import type { CSSProperties } from 'react';
import type { SaleDocumentDetails } from '../types';
import { formatDateTime } from '../utils';

type Props = {
  data: SaleDocumentDetails;
  panelStrongStyle: CSSProperties;
};

export function CustomerReturnsDetailsNotes({ data, panelStrongStyle }: Props) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        Izoh
      </p>
      <div className="rounded-2xl border p-4 text-sm md:p-5" style={panelStrongStyle}>
        <p style={{ color: 'var(--color-title)' }}>{data.notes || '-'}</p>
        <p className="mt-2" style={{ color: 'var(--color-muted)' }}>
          Oxirgi yangilanish:{' '}
          <span style={{ color: 'var(--color-title)' }}>{formatDateTime(data.updatedAt)}</span>
        </p>
      </div>
    </div>
  );
}
