import {
  FilterContainer,
  FilterField,
  FilterGrid,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  itemTypeFilter: 'all' | 'book' | 'product';
  onItemTypeChange: (value: 'all' | 'book' | 'product') => void;
  onReset: () => void;
};

export function CategoriesFilters({
  query,
  onQueryChange,
  itemTypeFilter,
  onItemTypeChange,
  onReset,
}: Props) {
  return (
    <FilterContainer>
      <FilterGrid className="md:grid-cols-[1fr_220px_auto]">
        <FilterField label="Qidiruv">
          <FilterInput
            value={query}
            onChange={onQueryChange}
            placeholder="Bo'lim nomi bo'yicha qidirish..."
          />
        </FilterField>
        <FilterField label="Turi">
          <FilterSelect
            value={itemTypeFilter}
            onChange={(value) => onItemTypeChange(value as 'all' | 'book' | 'product')}
            options={[
              { value: 'all', label: 'Barchasi' },
              { value: 'book', label: 'Kitoblar' },
              { value: 'product', label: 'Tovarlar' },
            ]}
          />
        </FilterField>
        <div className="flex items-end">
          <FilterResetButton onClick={onReset} ariaLabel="reset-categories-filters" />
        </div>
      </FilterGrid>
    </FilterContainer>
  );
}
