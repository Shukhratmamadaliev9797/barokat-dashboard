import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  dateFrom: string;
  dateTo: string;
  onQueryChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
};

export function CustomerTurnoverFilters({
  query,
  dateFrom,
  dateTo,
  onQueryChange,
  onDateFromChange,
  onDateToChange,
}: Props) {
  return (
    <FilterContainer>
      <div className="flex flex-wrap items-end gap-3">
        <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
          <FilterField label="Xaridor qidirish">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Ism yoki telefon bo'yicha qidirish"
            />
          </FilterField>
        </div>
        <div style={{ flex: '1.2 1 420px', minWidth: '280px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
            className="min-w-0"
          />
        </div>
      </div>
    </FilterContainer>
  );
}

