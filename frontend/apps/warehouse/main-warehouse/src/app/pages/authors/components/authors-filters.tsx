import {
  FilterContainer,
  FilterField,
  FilterGrid,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { AuthorTopFilter } from '../types/authors.types';
import { topFilterOptions } from '../constants/authors.constants';

type Props = {
  query: string;
  topFilter: AuthorTopFilter;
  onQueryChange: (value: string) => void;
  onTopFilterChange: (value: AuthorTopFilter) => void;
  onReset: () => void;
};

export function AuthorsFilters({
  query,
  topFilter,
  onQueryChange,
  onTopFilterChange,
  onReset,
}: Props) {
  return (
    <FilterContainer>
      <FilterGrid className="md:grid-cols-[1fr_220px_auto]">
        <FilterField label="Qidiruv">
          <FilterInput
            value={query}
            onChange={onQueryChange}
            placeholder="Muallif nomi bo'yicha qidirish..."
          />
        </FilterField>
        <FilterField label="Top muallif">
          <FilterSelect
            value={topFilter}
            onChange={(value) => onTopFilterChange(value as AuthorTopFilter)}
            options={topFilterOptions}
          />
        </FilterField>
        <div className="flex items-end">
          <FilterResetButton onClick={onReset} ariaLabel="Filter reset" />
        </div>
      </FilterGrid>
    </FilterContainer>
  );
}

