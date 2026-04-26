import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterSelect,
} from '@frontend-nx2/ui';

type TransferProfitFiltersProps = {
  branchId: number | 'all' | '';
  branches: Array<{ id: number; name: string }>;
  dateFrom: string;
  dateTo: string;
  onBranchChange: (value: number | 'all' | '') => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
};

export function TransferProfitFilters({
  branchId,
  branches,
  dateFrom,
  dateTo,
  onBranchChange,
  onDateFromChange,
  onDateToChange,
}: TransferProfitFiltersProps) {
  return (
    <FilterContainer>
      <div className="flex flex-wrap items-end gap-3">
        <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
          <FilterField label="Fillial">
            <FilterSelect
              value={branchId === '' ? '' : branchId === 'all' ? 'all' : String(branchId)}
              onChange={(value) =>
                onBranchChange(
                  value === '' ? '' : value === 'all' ? 'all' : Number(value),
                )
              }
              placeholder="Fillialni tanlang"
              options={[
                { value: 'all', label: 'Barcha filliallar' },
                ...branches.map((item) => ({
                  value: String(item.id),
                  label: item.name,
                })),
              ]}
            />
          </FilterField>
        </div>
        <div style={{ flex: '1.4 1 420px', minWidth: '280px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
            className="min-w-0"
          />
        </div>
      </div>
    </FilterContainer>
  );
}
