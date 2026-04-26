import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
} from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { BranchesPageHeader } from '../../../../components/branches-page-header';
import { useBranchesInfoData, useBranchesInfoDeleteFlow } from '../hooks';
import type { BranchItem } from '../../../../services/branches.api';
import { BranchesInfoDeleteModals } from './branches-info-delete-modals';
import { BranchesInfoFilters } from './branches-info-filters';
import { BranchesInfoHeaderIcon } from './branches-info-header-icon';
import { BranchesInfoTable } from './branches-info-table';

export function BranchesInfoPage() {
  const navigate = useNavigate();

  const {
    filteredRows,
    load,
    loadError,
    loading,
    regionFilter,
    regionOptions,
    resetFilters,
    rowIndexMap,
    searchQuery,
    setRegionFilter,
    setSearchQuery,
    retryLoad,
  } = useBranchesInfoData();

  const {
    closeDeleteFlow,
    confirmDelete,
    deleteCheck,
    deleteTarget,
    isDeleteCheckLoading,
    isDeleting,
    openDeleteFlow,
    showDeleteBlockedModal,
  } = useBranchesInfoDeleteFlow({ onDeleted: load });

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
      <BranchesPageHeader
        title="Filliallar"
        description="Barcha filliallarni ko'rish, qidirish va boshqarish."
        icon={<BranchesInfoHeaderIcon />}
        action={
          <IconOutlineButton
            size="sm"
            label="Yangi fillial qo'shish"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M5 10.5 12 5l7 5.5V19H5v-8.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 19v-4.5A1.5 1.5 0 0 1 10.5 13h3A1.5 1.5 0 0 1 15 14.5V19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            onClick={() => navigate('/main-warehouse/branches/create')}
          />
        }
      />

      <BranchesInfoFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        regionFilter={regionFilter}
        setRegionFilter={setRegionFilter}
        regionOptions={regionOptions}
        onReset={resetFilters}
      />

      <BranchesInfoTable
        rows={filteredRows}
        loading={false}
        rowIndexMap={rowIndexMap}
        onRowClick={(row: BranchItem) => navigate(`${row.id}`)}
        onEdit={(row: BranchItem) => navigate(`/main-warehouse/branches/edit/${row.id}`)}
        onOpenAktSverka={(row: BranchItem) =>
          navigate(`/main-warehouse/reports/branch-akt-sverka/${row.id}`)
        }
        onDelete={openDeleteFlow}
      />

      <BranchesInfoDeleteModals
        deleteTarget={deleteTarget}
        deleteCheck={deleteCheck}
        showDeleteBlockedModal={showDeleteBlockedModal}
        isDeleting={isDeleting}
        isDeleteCheckLoading={isDeleteCheckLoading}
        onClose={closeDeleteFlow}
        onConfirm={() => {
          void confirmDelete();
        }}
        onCloseBlocked={closeDeleteFlow}
      />
    </section>
  );
}
