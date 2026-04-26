import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { OnlineCouponType } from '../services/online-coupons.api';

type Props = {
  search: string;
  typeFilter: OnlineCouponType | '';
  statusFilter: 'all' | 'active' | 'inactive';
  onSearchChange: (value: string) => void;
  onTypeFilterChange: (value: OnlineCouponType | '') => void;
  onStatusFilterChange: (value: 'all' | 'active' | 'inactive') => void;
  onReset: () => void;
};

export function OnlineCouponsFilters({
  search,
  typeFilter,
  statusFilter,
  onSearchChange,
  onTypeFilterChange,
  onStatusFilterChange,
  onReset,
}: Props) {
  return (
    <FilterContainer>
      <div className="flex flex-wrap items-end gap-3">
        <div style={{ flex: '1.8 1 320px', minWidth: '260px' }}>
          <FilterField label="Qidiruv" className="space-y-1.5">
            <FilterInput
              value={search}
              onChange={onSearchChange}
              placeholder="Promokod kodi yoki nomi..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="Chegirma turi" className="space-y-1.5">
            <FilterSelect
              value={typeFilter}
              onChange={(value: string) =>
                onTypeFilterChange(value as OnlineCouponType | '')
              }
              placeholder="Barchasi"
              options={[
                { label: 'Barchasi', value: '' },
                { label: 'Foiz (%)', value: 'percent' },
                { label: 'Pul summasi', value: 'fixed_amount' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="Holat" className="space-y-1.5">
            <FilterSelect
              value={statusFilter}
              onChange={(value: string) =>
                onStatusFilterChange(value as 'all' | 'active' | 'inactive')
              }
              options={[
                { label: 'Barchasi', value: 'all' },
                { label: 'Hozir aktiv', value: 'active' },
                { label: 'Nofaol', value: 'inactive' },
              ]}
            />
          </FilterField>
        </div>

        <div className="flex items-end">
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-online-promocode-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
