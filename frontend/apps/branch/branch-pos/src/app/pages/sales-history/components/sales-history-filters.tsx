import type { CSSProperties } from 'react';
import { STATUS_FILTERS, type SaleDocumentStatus } from '../types';

type Props = {
  panelStrongStyle: CSSProperties;
  panelStyle: CSSProperties;
  query: string;
  setQuery: (value: string) => void;
  status: '' | SaleDocumentStatus;
  setStatus: (value: '' | SaleDocumentStatus) => void;
};

export function SalesHistoryFilters({
  panelStrongStyle,
  panelStyle,
  query,
  setQuery,
  status,
  setStatus,
}: Props) {
  return (
    <div className="rounded-2xl border p-4 md:p-5" style={panelStrongStyle}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-1.5">
          <p className="text-xs font-medium" style={{ color: 'var(--color-muted)' }}>
            Qidiruv
          </p>
          <input
            className="h-10 w-full rounded-xl border px-3 text-sm outline-none"
            style={panelStyle}
            placeholder="Hujjat raqami bo'yicha..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-medium" style={{ color: 'var(--color-muted)' }}>
            Holat
          </p>
          <select
            className="h-10 w-full rounded-xl border px-3 text-sm outline-none"
            style={panelStyle}
            value={status}
            onChange={(event) => setStatus(event.target.value as '' | SaleDocumentStatus)}
          >
            {STATUS_FILTERS.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
