import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  clientNameFilter: string;
  paymentTypeFilter: string;
  fromDate: string;
  toDate: string;
  onClientNameFilterChange: (value: string) => void;
  onPaymentTypeFilterChange: (value: string) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset: () => void;
};

export function CustomerPaymentsFilters({
  clientNameFilter,
  paymentTypeFilter,
  fromDate,
  toDate,
  onClientNameFilterChange,
  onPaymentTypeFilterChange,
  onFromDateChange,
  onToDateChange,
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
        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="Xaridor ismi">
            <FilterInput
              value={clientNameFilter}
              onChange={onClientNameFilterChange}
              placeholder="Xaridor ismi yoki telefon..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="To'lov turi">
            <FilterSelect
              value={paymentTypeFilter}
              onChange={onPaymentTypeFilterChange}
              options={[
                { value: '', label: 'Barchasi' },
                { value: 'SOM', label: "So'm" },
                { value: 'DOLLAR', label: 'Dollar' },
                { value: 'KARTA', label: 'Karta' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <DateRangePicker
            from={fromDate}
            to={toDate}
            onFromChange={onFromDateChange}
            onToChange={onToDateChange}
            className="min-w-0"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-customer-payments-filters"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
