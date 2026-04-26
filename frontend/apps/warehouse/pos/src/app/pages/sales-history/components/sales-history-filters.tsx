import {
  DateInput,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import {
  SALES_STATUS_OPTIONS,
  type SalesHistoryStatusFilter,
} from '../types/sales-history.types';

type SalesHistoryFiltersProps = {
  statusFilter: SalesHistoryStatusFilter;
  setStatusFilter: (value: SalesHistoryStatusFilter) => void;
  sellerQuery: string;
  setSellerQuery: (value: string) => void;
  customerQuery: string;
  setCustomerQuery: (value: string) => void;
  dateQuery: string;
  setDateQuery: (value: string) => void;
  onReset: () => void;
};

export function SalesHistoryFilters({
  statusFilter,
  setStatusFilter,
  sellerQuery,
  setSellerQuery,
  customerQuery,
  setCustomerQuery,
  dateQuery,
  setDateQuery,
  onReset,
}: SalesHistoryFiltersProps) {
  return (
    <FilterContainer>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '12px',
          overflow: 'visible',
          paddingLeft: '8px',
          paddingRight: '8px',
          paddingBottom: '8px',
        }}
      >
        <div style={{ flex: '1 1 0', minWidth: '180px' }}>
          <FilterField label="Sotuvchi">
            <FilterInput
              value={sellerQuery}
              onChange={setSellerQuery}
              placeholder="Sotuvchini kiriting..."
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 0', minWidth: '180px' }}>
          <FilterField label="Xaridor">
            <FilterInput
              value={customerQuery}
              onChange={setCustomerQuery}
              placeholder="Xaridorni kiriting..."
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 0', minWidth: '180px' }}>
          <FilterField label="Sana">
            <DateInput
              value={dateQuery}
              onChange={setDateQuery}
              placeholder="Sanani tanlang..."
            />
          </FilterField>
        </div>
        <div style={{ flex: '1 1 0', minWidth: '180px' }}>
          <FilterField label="Status">
            <FilterSelect
              value={statusFilter}
              onChange={(value) => setStatusFilter(value as SalesHistoryStatusFilter)}
              options={SALES_STATUS_OPTIONS}
            />
          </FilterField>
        </div>
        <div style={{ flex: '0 0 auto' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-sales-history-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
