import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  setQuery: (next: string) => void;
  reset: () => void;
};

export function BranchInventoryDetailsFilters({
  query,
  setQuery,
  reset,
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
        <div style={{ flex: '1 1 0', minWidth: '260px' }}>
          <FilterField label="Qidiruv">
            <FilterInput
              value={query}
              onChange={setQuery}
              placeholder="Mahsulot yoki category bo'yicha qidiring"
            />
          </FilterField>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={reset}
            ariaLabel="reset-branch-inventory-details-filters"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
