import { BackButton } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { BranchesPageHeader } from '../../../../components/branches-page-header';
import { useBranchesInventory } from '../hooks';
import { BranchesInventoryFilters } from './branches-inventory-filters';
import { BranchesInventoryTable } from './branches-inventory-table';

export function BranchesInventoryPage() {
  const navigate = useNavigate();
  const {
    query,
    setQuery,
    filterField,
    setFilterField,
    rows,
    loading,
    error,
    branchName,
    totalItems,
    tableHeightClass,
  } = useBranchesInventory();

  return (
    <section className="space-y-4">
      <BranchesPageHeader
        title={`Inventar ${branchName || ''}`.trim()}
        description="Fillial omboridagi yetkazilgan mahsulotlar."
        icon={<InventoryIcon />}
        action={
          <BackButton onClick={() => navigate('/branch/requests')} />
        }
      />

      <BranchesInventoryFilters
        query={query}
        filterField={filterField}
        onQueryChange={setQuery}
        onFilterFieldChange={setFilterField}
      />

      <BranchesInventoryTable
        rows={rows}
        loading={loading}
        error={error}
        totalItems={totalItems}
        tableHeightClass={tableHeightClass}
      />
    </section>
  );
}

function InventoryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M3 7l9-4 9 4-9 4-9-4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 7v10l9 4 9-4V7M12 11v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
