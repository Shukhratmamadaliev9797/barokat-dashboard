import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  nameFilter: string;
  ratingFilter: string;
  setNameFilter: (value: string) => void;
  setRatingFilter: (value: string) => void;
};

export function OnlineCommentsFilters({
  nameFilter,
  ratingFilter,
  setNameFilter,
  setRatingFilter,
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
          <FilterField label="Ism" className="space-y-1.5">
            <FilterInput
              value={nameFilter}
              onChange={setNameFilter}
              placeholder="Foydalanuvchi ismi..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="Reyting" className="space-y-1.5">
            <FilterSelect
              value={ratingFilter}
              onChange={setRatingFilter}
              placeholder="Barchasi"
              options={[
                { value: '5', label: '5' },
                { value: '4', label: '4' },
                { value: '3', label: '3' },
                { value: '2', label: '2' },
                { value: '1', label: '1' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={() => {
              setNameFilter('');
              setRatingFilter('');
            }}
            ariaLabel="reset-online-comments-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
