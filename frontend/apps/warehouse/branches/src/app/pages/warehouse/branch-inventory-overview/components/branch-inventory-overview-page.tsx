import {
  BackButton,
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  PageHeader,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBranchInventoryOverview } from '../hooks';
import type { BranchInventoryOverviewRow } from '../types';
import { formatAddress } from '../utils';

export function BranchInventoryOverviewPage() {
  const navigate = useNavigate();
  const {
    branchOptions,
    filteredRows,
    loadError,
    loading,
    retryLoad,
    selectedBranchId,
    setSelectedBranchId,
  } =
    useBranchInventoryOverview();

  const rows = filteredRows ?? [];

  const columns = useMemo<InfoListTableColumn<BranchInventoryOverviewRow>[]>(
    () => [
      {
        key: 'index',
        header: '#',
        width: '72px',
        renderCell: (row: BranchInventoryOverviewRow) =>
          String(rows.findIndex((item) => item.id === row.id) + 1),
      },
      { key: 'name', header: 'Fillial', renderCell: (row: BranchInventoryOverviewRow) => row.name },
      {
        key: 'inventoryCount',
        header: 'Mahsulotlar turi',
        width: '150px',
        renderCell: (row: BranchInventoryOverviewRow) =>
          new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 0 }).format(Number(row.inventoryCount ?? 0)),
      },
      {
        key: 'totalProductsCount',
        header: 'Umumiy mahsulotlar soni',
        width: '220px',
        renderCell: (row: BranchInventoryOverviewRow) =>
          new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 0 }).format(Number(row.totalOnHandQuantity ?? 0)),
      },
      { key: 'status', header: 'Holat', width: '130px', renderCell: (row: BranchInventoryOverviewRow) => (row.status === 'active' ? 'Faol' : 'Nofaol') },
      { key: 'address', header: 'Manzil', renderCell: (row: BranchInventoryOverviewRow) => formatAddress(row) || '-' },
    ],
    [rows],
  );

  if (loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (loadError) {
    if (loadError.type === 'network') {
      return <GlobalNetworkErrorState onRetry={retryLoad} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={loadError.message}
        onRetry={retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Fillial inventari"
        description="Filliallar kesimida mahsulot turlari va umumiy qoldiq."
        breadcrumbItems={[
          { label: 'Fillial inventari', onClick: () => navigate('/branch/inventory') },
          { label: 'Filliallar kesimi' },
        ]}
        icon={<HeaderIcon />}
        action={<BackButton onClick={() => navigate('/branch/requests')} />}
      />

      <FilterContainer>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px' }}>
          <div style={{ flex: '1 1 0', minWidth: '220px' }}>
            <FilterField label="Filliallar">
              <FilterSelect
                value={selectedBranchId}
                onChange={setSelectedBranchId}
                options={[
                  { value: '', label: 'Barchasi' },
                  ...branchOptions.map((option) => ({ value: option.id, label: option.name })),
                ]}
              />
            </FilterField>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
            <FilterResetButton onClick={() => setSelectedBranchId('')} ariaLabel="reset-branch-inventory-filters" />
          </div>
        </div>
      </FilterContainer>

      <InfoListTable
        columns={columns}
        rows={rows}
        rowKey={(row: BranchInventoryOverviewRow) => row.id}
        isLoading={false}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Fillial inventari topilmadi"
        onRowClick={(row: BranchInventoryOverviewRow) => navigate(`/main-warehouse/branches/inventory/${row.id}`)}
      />
    </section>
  );
}

function HeaderIcon() {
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
