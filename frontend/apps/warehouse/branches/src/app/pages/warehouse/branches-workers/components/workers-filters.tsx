import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';

export function BranchesWorkersFilters({
  branches,
  selectedBranchId,
  query,
  onBranchChange,
  onQueryChange,
  onReset,
}: {
  branches: BranchItem[];
  selectedBranchId: number;
  query: string;
  onBranchChange: (value: number) => void;
  onQueryChange: (value: string) => void;
  onReset: () => void;
}) {
  return (
    <FilterContainer>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px' }}>
        <div style={{ flex: '0 1 220px', minWidth: '180px' }}>
          <FilterField label="Fillial">
            <FilterSelect
              value={selectedBranchId ? String(selectedBranchId) : ''}
              onChange={(value: string) => onBranchChange(Number(value || 0))}
              options={branches.map((item) => ({ value: String(item.id), label: item.name }))}
            />
          </FilterField>
        </div>

        <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
          <FilterField label="Qidiruv">
            <FilterInput value={query} onChange={onQueryChange} placeholder="Hodim qidirish..." />
          </FilterField>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton onClick={onReset} ariaLabel="reset-branches-workers-filters" />
        </div>
      </div>
    </FilterContainer>
  );
}
