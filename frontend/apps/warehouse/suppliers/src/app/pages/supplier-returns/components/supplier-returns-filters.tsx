import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  supplierSearch: string;
  paymentType: string;
  dateFrom: string;
  dateTo: string;
  onSupplierSearchChange: (value: string) => void;
  onPaymentTypeChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onReset: () => void;
};

export function SupplierReturnsFilters({
  supplierSearch,
  paymentType,
  dateFrom,
  dateTo,
  onSupplierSearchChange,
  onPaymentTypeChange,
  onDateFromChange,
  onDateToChange,
  onReset,
}: Props) {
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
        <div style={{ flex: '1 1 260px', minWidth: '240px' }}>
          <FilterField label="Ta'minotchi ismi">
            <FilterInput
              value={supplierSearch}
              onChange={onSupplierSearchChange}
              placeholder="Ta'minotchi ismi yoki nomeri..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="To'lov turi">
            <FilterSelect
              value={paymentType}
              onChange={onPaymentTypeChange}
              options={[
                { value: '', label: 'Barchasi' },
                { value: "So'm", label: "So'm" },
                { value: 'Dollar', label: 'Dollar' },
                { value: 'Karta', label: 'Karta' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
            className="min-w-0"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            ariaLabel="supplier-returns-reset-filters"
            title="Filterni tozalash"
            onClick={onReset}
          />
        </div>
      </div>
    </FilterContainer>
  );
}
