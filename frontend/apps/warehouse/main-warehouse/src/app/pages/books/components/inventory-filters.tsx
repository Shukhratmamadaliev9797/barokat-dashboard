import {
  FilterContainer,
  FilterField,
  FilterGrid,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type InventoryFiltersProps = {
  query: string;
  categoryFilter: string;
  publisherFilter: string;
  authorFilter: string;
  categories: string[];
  publishers: string[];
  authors: string[];
  searchPlaceholder: string;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onPublisherChange: (value: string) => void;
  onAuthorChange: (value: string) => void;
  onReset: () => void;
};

export function InventoryFilters({
  query,
  categoryFilter,
  publisherFilter,
  authorFilter,
  categories,
  publishers,
  authors,
  searchPlaceholder,
  onQueryChange,
  onCategoryChange,
  onPublisherChange,
  onAuthorChange,
  onReset,
}: InventoryFiltersProps) {
  return (
    <FilterContainer>
      <FilterGrid className="md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_13rem_13rem_13rem_auto]">
        <FilterField label="Qidiruv" className="md:col-span-2 xl:col-span-1">
          <FilterInput
            value={query}
            onChange={onQueryChange}
            placeholder={searchPlaceholder}
          />
        </FilterField>
        <FilterField label="Kategoriya">
          <FilterSelect
            value={categoryFilter}
            onChange={onCategoryChange}
            options={[
              { value: '', label: 'Barchasi' },
              ...categories.map((item) => ({ value: item, label: item })),
            ]}
          />
        </FilterField>
        <FilterField label="Nashriyot">
          <FilterSelect
            value={publisherFilter}
            onChange={onPublisherChange}
            options={[
              { value: '', label: 'Barchasi' },
              ...publishers.map((item) => ({ value: item, label: item })),
            ]}
          />
        </FilterField>
        <FilterField label="Muallif">
          <FilterSelect
            value={authorFilter}
            onChange={onAuthorChange}
            options={[
              { value: '', label: 'Barchasi' },
              ...authors.map((item) => ({ value: item, label: item })),
            ]}
          />
        </FilterField>
        <div className="flex items-end md:col-span-2 xl:col-span-1 xl:justify-end">
          <FilterResetButton
            aria-label="reset-filters"
            title="Filterni tozalash"
            onClick={onReset}
          />
        </div>
      </FilterGrid>
    </FilterContainer>
  );
}
