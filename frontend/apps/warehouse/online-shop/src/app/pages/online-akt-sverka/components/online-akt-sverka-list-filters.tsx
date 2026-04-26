import { Button, Typography } from '@frontend-nx2/ui';

type OnlineAktSverkaListFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
};

const inputStyle = {
  backgroundColor: 'var(--color-panel)',
  borderColor: 'var(--color-slate-border)',
  color: 'var(--color-title)',
};

export function OnlineAktSverkaListFilters({
  search,
  onSearchChange,
  onSearch,
  onClear,
}: OnlineAktSverkaListFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3">
      <label className="flex w-[360px] flex-col gap-1">
        <Typography variant="caption" tone="muted">
          Qidiruv
        </Typography>
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Ism, telefon yoki email"
          className="h-10 w-full rounded-lg border px-3 text-sm focus:outline-none font-body"
          style={inputStyle}
        />
      </label>

      <Button variant="secondary" onClick={onSearch}>
        Qidirish
      </Button>

      <Button variant="ghost" onClick={onClear}>
        Tozalash
      </Button>
    </div>
  );
}
