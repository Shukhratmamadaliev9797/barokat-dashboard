import { DateRangePicker, SectionContainer, Typography } from '@frontend-nx2/ui';

type WorkerAktSverkaDetailFiltersProps = {
  heading: string;
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onOpenWorkerSearch: () => void;
};

export function WorkerAktSverkaDetailFilters({
  heading,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onOpenWorkerSearch,
}: WorkerAktSverkaDetailFiltersProps) {
  return (
    <SectionContainer label="Filterlar">
      <div className="overflow-x-auto">
        <div className="flex min-w-full flex-nowrap items-end gap-3">
          <div className="min-w-[320px] flex-1">
            <Typography variant="caption" tone="muted">
              Hodim
            </Typography>
            <button
              type="button"
              onClick={onOpenWorkerSearch}
              className="h-10 w-full rounded-lg border px-3 text-left text-sm"
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: 'var(--color-panel)',
                color: 'var(--color-title)',
              }}
            >
              {heading}
            </button>
          </div>
          <div className="min-w-[320px] flex-1">
            <DateRangePicker
              from={dateFrom}
              to={dateTo}
              onFromChange={onDateFromChange}
              onToChange={onDateToChange}
            />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}

