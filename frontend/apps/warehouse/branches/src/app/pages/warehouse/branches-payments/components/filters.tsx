import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';
import type { StatusFilter } from '../types';

type BranchesPaymentsFiltersProps = {
  branches: BranchItem[];
  branchIdFilter: string;
  paymentTypeFilter: string;
  statusFilter: StatusFilter;
  fromDate: string;
  toDate: string;
  onBranchIdFilterChange: (value: string) => void;
  onPaymentTypeFilterChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset: () => void;
};

export function BranchesPaymentsFilters(props: BranchesPaymentsFiltersProps) {
  const {
    branches,
    branchIdFilter,
    paymentTypeFilter,
    statusFilter,
    fromDate,
    toDate,
    onBranchIdFilterChange,
    onPaymentTypeFilterChange,
    onStatusFilterChange,
    onFromDateChange,
    onToDateChange,
    onReset,
  } = props;

  return (
    <FilterContainer>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px' }}>
        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="Fillial">
            <FilterSelect
              value={branchIdFilter}
              onChange={onBranchIdFilterChange}
              options={[
                { value: '', label: 'Barchasi' },
                ...branches.map((item) => ({ value: String(item.id), label: item.name })),
              ]}
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <FilterField label="To'lov turi">
            <FilterSelect
              value={paymentTypeFilter}
              onChange={onPaymentTypeFilterChange}
              options={[
                { value: '', label: 'Barchasi' },
                { value: 'som', label: "So'm" },
                { value: 'dollar', label: 'Dollar' },
                { value: 'karta', label: 'Karta' },
              ]}
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          <FilterField label="Holat">
              <FilterSelect
                value={statusFilter}
                onChange={(value: string) =>
                  onStatusFilterChange((value as StatusFilter) || 'active')
                }
                options={[
                { value: 'active', label: 'Faol' },
                { value: 'cancelled', label: "Bekor qilingan" },
                { value: 'all', label: 'Barchasi' },
              ]}
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
          <DateRangePicker
            from={fromDate}
            to={toDate}
            onFromChange={onFromDateChange}
            onToChange={onToDateChange}
            className="min-w-0"
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton onClick={onReset} ariaLabel="reset-branches-payments-filters" />
        </div>
      </div>
    </FilterContainer>
  );
}
