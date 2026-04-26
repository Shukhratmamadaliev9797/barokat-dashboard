import { DateRangePicker, SectionContainer, Typography } from '@frontend-nx2/ui';
type Props = {
  dateFrom: string;
  dateTo: string;
  heading: string;
  setDateFrom: (value: string) => void;
  setDateTo: (value: string) => void;
  onOpenBranchModal: () => void;
};

export function BranchAktSverkaDetailsFilters({
  dateFrom,
  dateTo,
  heading,
  setDateFrom,
  setDateTo,
  onOpenBranchModal,
}: Props) {
  return (
    <SectionContainer label="Filterlar">
      <div className="overflow-x-auto">
        <div className="flex min-w-full flex-nowrap items-end gap-3">
          <div className="min-w-[320px] flex-1">
            <Typography variant="caption" tone="muted">
              Fillial
            </Typography>
            <button
              type="button"
              onClick={onOpenBranchModal}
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
            <DateRangePicker from={dateFrom} to={dateTo} onFromChange={setDateFrom} onToChange={setDateTo} />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
