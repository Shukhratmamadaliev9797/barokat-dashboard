import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
} from '@frontend-nx2/ui';

type SupplierDiscountsFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onReset: () => void;
};

export function SupplierDiscountsFilters({
  query,
  onQueryChange,
  onReset,
}: SupplierDiscountsFiltersProps) {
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
        <div style={{ flex: '1.6 1 320px', minWidth: '260px' }}>
          <FilterField label="Ta'minotchi" className="space-y-1.5">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Ta'minotchi ismi yoki telefon..."
            />
          </FilterField>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="discounts-reset-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
