import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { KindFilter } from '../utils/product-akt-sverka-list.utils';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  kindFilter: KindFilter;
  onKindFilterChange: (value: KindFilter) => void;
};

export function ProductAktSverkaFilters({
  query,
  onQueryChange,
  kindFilter,
  onKindFilterChange,
}: Props) {
  return (
    <FilterContainer>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <FilterField label="Qidiruv">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Mahsulot qidirish..."
            />
          </FilterField>
        </div>
        <div className="min-w-0">
          <FilterField label="Turi">
            <FilterSelect
              value={kindFilter}
              onChange={(value) => onKindFilterChange(value as KindFilter)}
              options={[
                { value: 'all', label: 'Barchasi' },
                { value: 'book', label: 'Kitoblar' },
                { value: 'product', label: 'Tovarlar' },
              ]}
            />
          </FilterField>
        </div>
      </div>
    </FilterContainer>
  );
}
