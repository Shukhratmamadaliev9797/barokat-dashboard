import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
} from '@frontend-nx2/ui';

type ExchangeRatesFiltersProps = {
  rateQuery: string;
  dateFrom: string;
  dateTo: string;
  onRateQueryChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onReset: () => void;
};

export function ExchangeRatesFilters({
  rateQuery,
  dateFrom,
  dateTo,
  onRateQueryChange,
  onDateFromChange,
  onDateToChange,
  onReset,
}: ExchangeRatesFiltersProps) {
  return (
    <FilterContainer>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        <div style={{ flex: '1 1 320px', minWidth: '240px' }}>
          <FilterField label="Kurs bo'yicha qidirish">
            <FilterInput
              value={rateQuery}
              onChange={onRateQueryChange}
              placeholder="Masalan: 12 650,25"
            />
          </FilterField>
        </div>

        <div style={{ flex: '0 1 320px', minWidth: '240px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
            className="w-full"
          />
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="Filtrni tozalash"
            title="Filtrni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
