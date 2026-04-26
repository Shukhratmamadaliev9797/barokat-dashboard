import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';

type BranchesOrdersFiltersProps = {
  branchId: string;
  onBranchIdChange: (value: string) => void;
  requestType?: string;
  onRequestTypeChange?: (value: string) => void;
  showRequestTypeFilter?: boolean;
  branchOptions: Array<{ id: number; name: string }>;
  fromDate: string;
  toDate: string;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset?: () => void;
};

export function BranchesOrdersFilters({
  branchId,
  onBranchIdChange,
  requestType,
  onRequestTypeChange,
  showRequestTypeFilter = false,
  branchOptions,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onReset,
}: BranchesOrdersFiltersProps) {
  const resetFilters = () => {
    if (onReset) {
      onReset();
      return;
    }
    onBranchIdChange('');
    onRequestTypeChange?.('');
    onFromDateChange('');
    onToDateChange('');
  };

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
          <FilterField label="Fillial">
            <FilterSelect
              value={branchId}
              onChange={onBranchIdChange}
              options={[
                { value: '', label: 'Barchasi' },
                ...branchOptions.map((item) => ({
                  value: String(item.id),
                  label: item.name,
                })),
              ]}
            />
          </FilterField>
        </div>

        {showRequestTypeFilter ? (
          <div style={{ flex: '0 1 220px', minWidth: '180px' }}>
            <FilterField label="So'rov turi">
              <FilterSelect
                value={requestType ?? ''}
                onChange={(value) => onRequestTypeChange?.(value)}
                options={[
                  { value: '', label: 'Barchasi' },
                  { value: 'branch_request', label: "Branch so'rovi" },
                  {
                    value: 'warehouse_direct_sale',
                    label: "Ombor to'g'ridan to'g'ri",
                  },
                ]}
              />
            </FilterField>
          </div>
        ) : null}

        <div style={{ flex: '0 1 280px', minWidth: '220px' }}>
          <DateRangePicker
            from={fromDate}
            to={toDate}
            onFromChange={onFromDateChange}
            onToChange={onToDateChange}
            className="min-w-0"
          />
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={resetFilters}
            ariaLabel="reset-branches-orders-filters"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
