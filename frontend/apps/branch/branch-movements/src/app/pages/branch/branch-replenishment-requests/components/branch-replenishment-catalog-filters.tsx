import { FilterField, FilterInput, FilterSelect } from '@frontend-nx2/ui';
import type { NamedItem } from '../types';

type Props = {
  inputStyle: React.CSSProperties;
  catalogItemType: 'book' | 'product';
  catalogQuery: string;
  filterCategoryId: string;
  filterAuthorId: string;
  filterPublisherId: string;
  filterStock: 'all' | 'in_stock' | 'out_of_stock';
  categoryOptions: NamedItem[];
  authorOptions: NamedItem[];
  publisherOptions: NamedItem[];
  setCatalogItemType: (value: 'book' | 'product') => void;
  setCatalogQuery: (value: string) => void;
  setFilterCategoryId: (value: string) => void;
  setFilterAuthorId: (value: string) => void;
  setFilterPublisherId: (value: string) => void;
  setFilterStock: (value: 'all' | 'in_stock' | 'out_of_stock') => void;
};

export function BranchReplenishmentCatalogFilters(props: Props) {
  const {
    inputStyle: _inputStyle,
    catalogItemType,
    catalogQuery,
    filterCategoryId,
    categoryOptions,
    setCatalogItemType,
    setCatalogQuery,
    setFilterCategoryId,
  } = props;

  return (
    <div className="space-y-1.5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <FilterField label="Qidiruv">
          <FilterInput
            value={catalogQuery}
            onChange={setCatalogQuery}
            placeholder="Mahsulot nomi yoki kodi bo'yicha qidiring"
          />
        </FilterField>

        <FilterField label="Tovar turi">
          <FilterSelect
            value={catalogItemType}
            onChange={(value) => setCatalogItemType(value as 'book' | 'product')}
            options={[
              { value: 'book', label: 'Kitoblar' },
              { value: 'product', label: 'Tovarlar' },
            ]}
          />
        </FilterField>

        <FilterField label="Kategoriya">
          <FilterSelect
            value={filterCategoryId}
            onChange={setFilterCategoryId}
            options={[
              { value: '', label: 'Barchasi' },
              ...categoryOptions.map((item) => ({
                value: String(item.id),
                label: item.name || `Kategoriya #${item.id}`,
              })),
            ]}
          />
        </FilterField>
      </div>
    </div>
  );
}
