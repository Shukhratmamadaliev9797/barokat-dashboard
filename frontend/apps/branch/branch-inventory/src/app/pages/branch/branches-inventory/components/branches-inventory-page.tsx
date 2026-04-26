import { BackButton, PageHeader } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { useBranchesInventory } from '../hooks';
import { BranchesInventorySearch } from './branches-inventory-search';
import { BranchesInventoryTable } from './branches-inventory-table';

export function BranchesInventoryPage() {
  const navigate = useNavigate();
  const {
    query,
    setQuery,
    categoryId,
    setCategoryId,
    categoryOptions,
    rows,
    loading,
    error,
    branchName,
    totalItems,
    tableHeightClass,
  } = useBranchesInventory();

  return (
    <section className="space-y-4">
      <PageHeader
        title={`Inventar ${branchName || ''}`.trim() || 'Inventar'}
        description="Fillial omboridagi yetkazilgan mahsulotlar."
        breadcrumbItems={[
          { label: 'Inventar', onClick: () => navigate('/branch/inventory') },
          { label: 'Ro‘yxat' },
        ]}
        icon={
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
        }
        action={<BackButton onClick={() => navigate('/branch/requests')} />}
      />

      <BranchesInventorySearch
        query={query}
        onQueryChange={setQuery}
        categoryId={categoryId}
        onCategoryIdChange={setCategoryId}
        categoryOptions={categoryOptions}
      />

      <BranchesInventoryTable
        rows={rows}
        loading={loading}
        error={error}
        totalItems={totalItems}
        tableHeightClass={tableHeightClass}
        onRowClick={(row) => navigate(`/branch/inventory/${row.bookVariantId}`)}
      />
    </section>
  );
}
