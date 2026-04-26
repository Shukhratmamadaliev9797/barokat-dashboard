import { BackButton, Button, Typography } from '@frontend-nx2/ui';

type OnlineAktSverkaDetailsFiltersProps = {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClear: () => void;
  onBack: () => void;
};

const inputStyle = {
  backgroundColor: 'var(--color-panel)',
  borderColor: 'var(--color-slate-border)',
  color: 'var(--color-title)',
};

export function OnlineAktSverkaDetailsFilters({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClear,
  onBack,
}: OnlineAktSverkaDetailsFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3">
      <BackButton onClick={onBack} />

      <label className="flex w-[220px] flex-col gap-1">
        <Typography variant="caption" tone="muted">
          Boshlanish sana
        </Typography>
        <input
          type="date"
          value={dateFrom}
          onChange={(event) => onDateFromChange(event.target.value)}
          className="h-10 w-full rounded-lg border px-3 text-sm focus:outline-none font-body"
          style={inputStyle}
        />
      </label>

      <label className="flex w-[220px] flex-col gap-1">
        <Typography variant="caption" tone="muted">
          Tugash sana
        </Typography>
        <input
          type="date"
          value={dateTo}
          onChange={(event) => onDateToChange(event.target.value)}
          className="h-10 w-full rounded-lg border px-3 text-sm focus:outline-none font-body"
          style={inputStyle}
        />
      </label>

      <Button variant="secondary" onClick={onClear}>
        Tozalash
      </Button>
    </div>
  );
}
