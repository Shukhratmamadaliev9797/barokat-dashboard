import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  onReset: () => void;
};

export function ClientsFilters({ query, onQueryChange, onReset }: Props) {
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
              value={query}
              onChange={onQueryChange}
              placeholder="Xaridor qidirish..."
            />
          </FilterField>
        </div>
        <div
          style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}
        >
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-clients-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
