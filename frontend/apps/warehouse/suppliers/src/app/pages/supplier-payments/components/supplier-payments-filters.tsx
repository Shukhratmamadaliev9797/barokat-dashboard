import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  supplierNameFilter: string;
  paymentTypeFilter: string;
  fromDate: string;
  toDate: string;
  onSupplierNameChange: (value: string) => void;
  onPaymentTypeChange: (value: string) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset: () => void;
};

export function SupplierPaymentsFilters({
  supplierNameFilter,
  paymentTypeFilter,
  fromDate,
  toDate,
  onSupplierNameChange,
  onPaymentTypeChange,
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
          <FilterField label="Ta'minotchi ismi">
            <FilterInput
              value={supplierNameFilter}
              onChange={onSupplierNameChange}
              placeholder="Ta'minotchi ismini yozing..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="To'lov turi">
            <FilterSelect
              value={paymentTypeFilter}
              onChange={onPaymentTypeChange}
              options={[
                { value: '', label: 'Barchasi' },
                { value: 'som', label: "So'm" },
                { value: 'dollar', label: 'Dollar' },
                { value: 'karta', label: 'Karta' },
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
            ariaLabel="reset-supplier-payments-filters"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
