import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type IncomingFiltersProps = {
  supplierSearch: string;
  paymentTypeFilter: string;
  dateFrom: string;
  dateTo: string;
  onSupplierSearchChange: (value: string) => void;
  onPaymentTypeChange: (value: string) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset: () => void;
};

export function IncomingFilters({
  supplierSearch,
  paymentTypeFilter,
  dateFrom,
  dateTo,
  onSupplierSearchChange,
  onPaymentTypeChange,
  onFromDateChange,
  onToDateChange,
  onReset,
}: IncomingFiltersProps) {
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
        <div style={{ flex: '1.2 1 280px', minWidth: '240px' }}>
          <FilterField label="Ta'minotchi" className="space-y-1.5">
            <FilterInput
              value={supplierSearch}
              onChange={onSupplierSearchChange}
              placeholder="Ta'minotchi ismi yoki telefon..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '0.8 1 220px', minWidth: '200px' }}>
          <FilterField label="To'lov turi" className="space-y-1.5">
            <FilterSelect
              value={paymentTypeFilter}
              onChange={onPaymentTypeChange}
              options={[
                { value: '', label: 'Barchasi' },
                { value: 'UZS', label: "So'm" },
                { value: 'USD', label: 'Dollar' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onFromDateChange}
            onToChange={onToDateChange}
            className="min-w-0"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
