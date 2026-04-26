import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  regionFilter: string;
  setRegionFilter: (value: string) => void;
  regionOptions: string[];
  onReset: () => void;
};

export function BranchesInfoFilters({
  searchQuery,
  setSearchQuery,
  regionFilter,
  setRegionFilter,
  regionOptions,
  onReset,
}: Props) {
  return (
    <FilterContainer>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
          <FilterField label="Qidiruv">
            <FilterInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Fillial nomi, manzil yoki telefon bo'yicha qidiring..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '0 1 220px', minWidth: '180px' }}>
          <FilterField label="Viloyat">
            <FilterSelect
              value={regionFilter}
              onChange={setRegionFilter}
              options={[
                { value: '', label: 'Barchasi' },
                ...regionOptions.map((region) => ({ value: region, label: region })),
              ]}
            />
          </FilterField>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton onClick={onReset} ariaLabel="reset-branches-filter" />
        </div>
      </div>
    </FilterContainer>
  );
}
