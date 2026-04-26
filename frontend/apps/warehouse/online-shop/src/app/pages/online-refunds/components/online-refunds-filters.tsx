import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type Props = {
  search: string;
  region: string;
  district: string;
  regionOptions: string[];
  districtOptions: string[];
  onSearchChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onDistrictChange: (value: string) => void;
  onReset: () => void;
};

export function OnlineRefundsFilters({
  search,
  region,
  district,
  regionOptions,
  districtOptions,
  onSearchChange,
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
              value={search}
              onChange={onSearchChange}
              placeholder="Buyurtma, mijoz yoki telefon..."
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
              placeholder={region ? 'Barchasi' : 'Avval viloyatni tanlang'}
              disabled={!region}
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
            ariaLabel="reset-online-refunds-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
