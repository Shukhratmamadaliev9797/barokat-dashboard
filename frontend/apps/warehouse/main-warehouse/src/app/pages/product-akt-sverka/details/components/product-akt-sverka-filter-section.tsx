import { DateRangePicker, SectionContainer, Typography } from '@frontend-nx2/ui';
import { kindLabel } from '../utils/product-akt-sverka-detail.utils';

type Props = {
  title: string;
  kind?: string;
  dateFrom: string;
  dateTo: string;
  onOpenProductSearch: () => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
};

export function ProductAktSverkaFilterSection({
  title,
  kind,
  dateFrom,
  dateTo,
  onOpenProductSearch,
  onDateFromChange,
  onDateToChange,
}: Props) {
  return (
    <SectionContainer label="Filterlar">
      <div className="overflow-x-auto">
        <div className="flex min-w-full flex-nowrap items-end gap-3">
          <div className="min-w-[320px] flex-[1.8]">
            <Typography variant="caption" tone="muted">
              Mahsulot
            </Typography>
            <button
              type="button"
              onClick={onOpenProductSearch}
              className="h-10 w-full rounded-lg border px-3 text-left text-sm"
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: 'var(--color-panel)',
                color: 'var(--color-title)',
              }}
            >
              {`${title} (${kindLabel(kind)})`}
            </button>
          </div>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
          />
        </div>
      </div>
    </SectionContainer>
  );
}
