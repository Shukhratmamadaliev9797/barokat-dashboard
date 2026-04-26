import {
  DateInput,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import {
  RETURN_STATUS_FILTERS,
  type ReturnStatusFilter,
} from '../types/customer-returns.types';

type CustomerReturnsFiltersProps = {
  customerQuery: string;
  setCustomerQuery: (value: string) => void;
  sellerQuery: string;
  setSellerQuery: (value: string) => void;
  dateQuery: string;
  setDateQuery: (value: string) => void;
  returnStatus: ReturnStatusFilter;
  setReturnStatus: (value: ReturnStatusFilter) => void;
  onReset: () => void;
};

export function CustomerReturnsFilters({
  customerQuery,
  setCustomerQuery,
  sellerQuery,
  setSellerQuery,
  dateQuery,
  setDateQuery,
  returnStatus,
  setReturnStatus,
  onReset,
}: CustomerReturnsFiltersProps) {
  return (
    <FilterContainer>
      <div
        style={{
          display: 'flex',
          flexWrap: 'nowrap',
          alignItems: 'flex-end',
          gap: '12px',
          overflowX: 'auto',
        }}
      >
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
          <FilterField label="Sotuvchi">
            <FilterInput
              value={sellerQuery}
              onChange={setSellerQuery}
              placeholder="Sotuvchini kiriting..."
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
          <FilterField label="Qaytarish holati">
            <FilterSelect
              value={returnStatus}
              onChange={(value: string) => setReturnStatus(value as ReturnStatusFilter)}
              options={RETURN_STATUS_FILTERS.map((item) => ({
                value: item.value,
                label: item.label,
              }))}
            />
          </FilterField>
        </div>
        <div style={{ flex: '0 0 auto' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-customer-returns-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
