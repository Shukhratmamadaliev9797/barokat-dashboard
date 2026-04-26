import {
  FilterContainer,
  FilterField,
  FilterInput,
} from '@frontend-nx2/ui';

type SupplierAktSverkaFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
};

export function SupplierAktSverkaFilters({
  query,
  onQueryChange,
}: SupplierAktSverkaFiltersProps) {
  return (
    <FilterContainer>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
          <FilterField label="Qidiruv">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Ta'minotchi qidirish..."
            />
          </FilterField>
        </div>
      </div>
    </FilterContainer>
  );
}
