import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { OnlineDiscountType } from '../services/online-discounts.api';

type Props = {
  search: string;
  typeFilter: OnlineDiscountType | '';
  statusFilter: 'all' | 'active' | 'inactive';
  onSearchChange: (value: string) => void;
  onTypeFilterChange: (value: OnlineDiscountType | '') => void;
  onStatusFilterChange: (value: 'all' | 'active' | 'inactive') => void;
  onReset: () => void;
};

export function OnlineDiscountsFilters({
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
              placeholder="Variant ID, nom yoki tavsif..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="Chegirma turi" className="space-y-1.5">
            <FilterSelect
              value={typeFilter}
              onChange={(value) => onTypeFilterChange(value as OnlineDiscountType | '')}
              placeholder="Barchasi"
              options={[
                { label: 'Barchasi', value: '' },
                { label: 'Foiz (%)', value: 'percent' },
                { label: 'Pul summasi', value: 'fixed_amount' },
                { label: 'Yangi narx', value: 'fixed_price' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="Holat" className="space-y-1.5">
            <FilterSelect
              value={statusFilter}
              onChange={(value) =>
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
            ariaLabel="reset-online-discount-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
