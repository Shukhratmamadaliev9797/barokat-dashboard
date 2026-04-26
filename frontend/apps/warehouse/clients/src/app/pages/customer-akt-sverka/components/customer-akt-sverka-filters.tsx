import { FilterContainer, FilterField, FilterInput } from '@frontend-nx2/ui';

type CustomerAktSverkaFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
};

export function CustomerAktSverkaFilters({
  query,
  onQueryChange,
}: CustomerAktSverkaFiltersProps) {
  return (
    <FilterContainer>
      <FilterField label="Qidiruv">
        <FilterInput
          value={query}
          onChange={onQueryChange}
          placeholder="Xaridor qidirish..."
        />
      </FilterField>
    </FilterContainer>
  );
}

