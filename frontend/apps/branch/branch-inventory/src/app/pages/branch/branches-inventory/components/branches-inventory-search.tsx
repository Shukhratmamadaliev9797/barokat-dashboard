import { FilterContainer, FilterField, FilterInput, FilterSelect } from '@frontend-nx2/ui';

type BranchesInventorySearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  categoryId: string;
  onCategoryIdChange: (value: string) => void;
  categoryOptions: Array<{ id: string; name: string }>;
};

export function BranchesInventorySearch({
  query,
  onQueryChange,
  categoryId,
  onCategoryIdChange,
  categoryOptions,
}: BranchesInventorySearchProps) {
  return (
    <FilterContainer>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <FilterField label="Nomi, shtrix code orqali qidirish">
          <FilterInput
            value={query}
            onChange={onQueryChange}
            placeholder="Nomi yoki shtrix kod kiriting"
          />
        </FilterField>
        <FilterField label="Category orqali qidirish">
          <FilterSelect
            value={categoryId}
            onChange={onCategoryIdChange}
            options={[
              { value: '', label: 'Barchasi' },
              ...categoryOptions.map((item) => ({
                value: item.id,
                label: item.name,
              })),
            ]}
          />
        </FilterField>
      </div>
    </FilterContainer>
  );
}
