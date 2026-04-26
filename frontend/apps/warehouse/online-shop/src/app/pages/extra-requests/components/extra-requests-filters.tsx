import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  status: 'all' | 'new' | 'read' | 'closed';
  onQueryChange: (value: string) => void;
  onStatusChange: (value: 'all' | 'new' | 'read' | 'closed') => void;
  onReset: () => void;
};

export function ExtraRequestsFilters({
  query,
  status,
  onQueryChange,
  onStatusChange,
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
        <div style={{ flex: '1.6 1 320px', minWidth: '260px' }}>
          <FilterField label="Qidiruv" className="space-y-1.5">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Ism, aloqa yoki xabar..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="Status" className="space-y-1.5">
            <FilterSelect
              value={status}
              onChange={(value) =>
                onStatusChange(value as 'all' | 'new' | 'read' | 'closed')
              }
              placeholder="Barchasi"
              options={[
                { value: 'all', label: 'Barcha statuslar' },
                { value: 'new', label: 'Yangi' },
                { value: 'read', label: "Ko'rilgan" },
                { value: 'closed', label: 'Yopilgan' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-extra-requests-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
