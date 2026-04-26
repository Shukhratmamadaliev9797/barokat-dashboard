import { DateRangePicker, SectionContainer, Typography } from '@frontend-nx2/ui';

type SupplierAktSverkaDetailFiltersProps = {
  heading: string;
  dateFrom: string;
  dateTo: string;
  onOpenSupplierSearch: () => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
};

export function SupplierAktSverkaDetailFilters({
  heading,
  dateFrom,
  dateTo,
  onOpenSupplierSearch,
  onDateFromChange,
  onDateToChange,
}: SupplierAktSverkaDetailFiltersProps) {
  return (
    <SectionContainer label="Filterlar">
      <div className="overflow-x-auto">
        <div className="flex min-w-full flex-nowrap items-end gap-3">
          <div className="min-w-[320px] flex-1">
            <Typography variant="caption" tone="muted">
              Ta'minotchi
            </Typography>
            <button
              type="button"
              onClick={onOpenSupplierSearch}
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
