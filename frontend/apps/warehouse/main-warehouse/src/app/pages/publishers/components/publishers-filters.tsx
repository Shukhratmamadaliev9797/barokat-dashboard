import {
  FilterContainer,
  FilterField,
  FilterGrid,
  FilterInput,
  FilterResetButton,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  onReset: () => void;
};

export function PublishersFilters({
  query,
  onQueryChange,
  onReset,
}: Props) {
  return (
    <FilterContainer>
      <FilterGrid className="md:grid-cols-[1fr_auto]">
        <FilterField label="Qidiruv">
          <FilterInput
            value={query}
            onChange={onQueryChange}
            placeholder="Nashriyot nomi bo'yicha qidirish..."
          />
        </FilterField>
        <div className="flex items-end">
          <FilterResetButton onClick={onReset} ariaLabel="Filter reset" />
        </div>
      </FilterGrid>
    </FilterContainer>
  );
}
