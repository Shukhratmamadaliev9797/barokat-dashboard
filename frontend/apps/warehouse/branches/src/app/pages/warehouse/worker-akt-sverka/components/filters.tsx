import { FilterContainer, FilterField, FilterInput } from '@frontend-nx2/ui';

type WorkerAktSverkaFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
};

export function WorkerAktSverkaFilters({
  query,
  onQueryChange,
}: WorkerAktSverkaFiltersProps) {
  return (
    <FilterContainer>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
          <FilterField label="Qidiruv">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Hodim qidirish..."
            />
          </FilterField>
        </div>
      </div>
    </FilterContainer>
  );
}

