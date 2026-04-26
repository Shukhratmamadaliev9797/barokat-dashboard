import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { AdvancePaymentTypeFilter } from '../types';

type AdvancePaymentFiltersProps = {
  paymentSearchQuery: string;
  paymentTypeFilter: AdvancePaymentTypeFilter;
  onSearchQueryChange: (value: string) => void;
  onTypeFilterChange: (value: AdvancePaymentTypeFilter) => void;
  onReset: () => void;
};

export function AdvancePaymentFilters({
  paymentSearchQuery,
  paymentTypeFilter,
  onSearchQueryChange,
  onTypeFilterChange,
  onReset,
}: AdvancePaymentFiltersProps) {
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
        <div style={{ flex: '1 1 320px', minWidth: '240px' }}>
          <FilterField label="Ism bo'yicha qidirish">
            <FilterInput
              value={paymentSearchQuery}
              onChange={onSearchQueryChange}
              placeholder="Hodim nomi bo'yicha qidiring..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '0 1 260px', minWidth: '220px' }}>
          <FilterField label="To'lov turi bo'yicha">
            <FilterSelect
              value={paymentTypeFilter}
              onChange={(value: unknown) =>
                onTypeFilterChange(String(value) as AdvancePaymentTypeFilter)
              }
              options={[
                { value: 'all', label: 'Barchasi' },
                { value: 'advance', label: "Avans to'lovi" },
                { value: 'salary', label: "Oylik to'lovi" },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-advance-payment-filters"
            title="Filterni tozalash"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
