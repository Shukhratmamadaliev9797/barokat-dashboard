import { DateRangePicker, FilterContainer, FilterField, FilterInput } from '@frontend-nx2/ui';

type NetProfitFiltersProps = {
  dateFrom: string;
  dateTo: string;
  productQ: string;
  customerQ: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onProductQChange: (value: string) => void;
  onCustomerQChange: (value: string) => void;
};

export function NetProfitFilters({
  dateFrom,
  dateTo,
  productQ,
  customerQ,
  onDateFromChange,
  onDateToChange,
  onProductQChange,
  onCustomerQChange,
}: NetProfitFiltersProps) {
  return (
    <FilterContainer>
      <div className="flex flex-wrap items-end gap-3">
        <div style={{ flex: '1.4 1 420px', minWidth: '280px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
            className="min-w-0"
          />
        </div>
        <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
          <FilterField label="Xaridor">
            <FilterInput
              value={customerQ}
              onChange={onCustomerQChange}
              placeholder="Xaridor bo'yicha qidirish"
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
          <FilterField label="Mahsulot">
            <FilterInput
              value={productQ}
              onChange={onProductQChange}
              placeholder="Mahsulot bo'yicha qidirish"
            />
          </FilterField>
        </div>
      </div>
    </FilterContainer>
  );
}
