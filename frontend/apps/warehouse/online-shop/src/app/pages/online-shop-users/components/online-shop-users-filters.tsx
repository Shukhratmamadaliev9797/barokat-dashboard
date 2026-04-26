import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  query: string;
  region: string;
  district: string;
  regionOptions: string[];
  districtOptions: string[];
  onQueryChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onDistrictChange: (value: string) => void;
  onReset: () => void;
};

export function OnlineShopUsersFilters({
  query,
  region,
  district,
  regionOptions,
  districtOptions,
  onQueryChange,
  onRegionChange,
  onDistrictChange,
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
              placeholder="Kod, ism yoki telefon..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="Viloyat" className="space-y-1.5">
            <FilterSelect
              value={region}
              onChange={onRegionChange}
              placeholder="Barchasi"
              options={regionOptions.map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="Tuman" className="space-y-1.5">
            <FilterSelect
              value={district}
              onChange={onDistrictChange}
              placeholder="Barchasi"
              options={districtOptions.map((item) => ({
                label: item,
                value: item,
              }))}
            />
          </FilterField>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-online-shop-users-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
