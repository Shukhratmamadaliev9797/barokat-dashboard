import { Typography } from '@frontend-nx2/ui';
import type { BranchInventoryFilterField } from '../types';

type Props = {
  query: string;
  filterField: BranchInventoryFilterField;
  onQueryChange: (value: string) => void;
  onFilterFieldChange: (value: BranchInventoryFilterField) => void;
};

const inputStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export function BranchesInventoryFilters({
  query,
  filterField,
  onQueryChange,
  onFilterFieldChange,
}: Props) {
  return (
    <div
      className="rounded-xl border p-3"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel-strong)',
      }}
    >
      <div className="grid gap-3 md:grid-cols-[220px_1fr]">
        <label className="space-y-1">
          <Typography as="span" variant="caption" tone="muted">
            Filter turi
          </Typography>
          <select
            value={filterField}
            onChange={(event) =>
              onFilterFieldChange(
                event.target.value as 'productName' | 'productCode',
              )
            }
            className="focus-accent h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={inputStyle}
          >
            <option value="productName">Mahsulot nomi</option>
            <option value="productCode">Mahsulot kodi</option>
          </select>
        </label>
        <label className="space-y-1">
          <Typography as="span" variant="caption" tone="muted">
            Qidiruv
          </Typography>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="focus-accent h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={inputStyle}
          />
        </label>
      </div>
    </div>
  );
}
