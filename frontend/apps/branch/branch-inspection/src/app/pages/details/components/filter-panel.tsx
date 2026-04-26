import { Card, Typography } from '@frontend-nx2/ui';
import {
  panelStrongStyle,
  panelStyle,
} from '../styles/inventory-details.styles';

export type DiffFilter = 'all' | 'changed' | 'plus' | 'minus';

type FilterPanelProps = {
  query: string;
  diffFilter: DiffFilter;
  onQueryChange: (value: string) => void;
  onDiffFilterChange: (value: DiffFilter) => void;
};

const FILTER_TABS: Array<{ value: DiffFilter; label: string }> = [
  { value: 'all', label: 'Barchasi' },
  { value: 'changed', label: 'Farq bor' },
  { value: 'plus', label: 'Ortiqcha (+)' },
  { value: 'minus', label: 'Kamomad (-)' },
];

export function FilterPanel({
  query,
  diffFilter,
  onQueryChange,
  onDiffFilterChange,
}: FilterPanelProps) {
  return (
    <Card className="space-y-3 p-4" style={panelStrongStyle}>
      <div className="grid gap-3 md:grid-cols-[1fr_240px]">
        <div className="space-y-1">
          <Typography variant="caption" tone="muted">
            Qidiruv (kod/nom)
          </Typography>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={panelStyle}
            placeholder="Kod yoki mahsulot nomi"
          />
        </div>
        <div className="space-y-1">
          <Typography variant="caption" tone="muted">
            Farq bo'yicha
          </Typography>
          <select
            value={diffFilter}
            onChange={(event) =>
              onDiffFilterChange(event.target.value as DiffFilter)
            }
            className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={panelStyle}
          >
            {FILTER_TABS.map((tab) => (
              <option key={tab.value} value={tab.value}>
                {tab.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Card>
  );
}
