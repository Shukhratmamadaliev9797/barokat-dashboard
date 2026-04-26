import {
  DateRangePicker,
  SectionContainer,
} from '@frontend-nx2/ui';

type SalesReportsFiltersProps = {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
};

export function SalesReportsFilters({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}: SalesReportsFiltersProps) {
  return (
    <SectionContainer label="Filterlar">
      <div className="overflow-x-auto">
        <div className="flex min-w-full flex-nowrap items-end gap-3">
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
