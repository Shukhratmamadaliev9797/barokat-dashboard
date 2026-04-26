import { useNavigate } from 'react-router-dom';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import {
  BranchesWorkersDeleteBlockedModal,
  BranchesWorkersDeleteModal,
  BranchesWorkersDetailsModal,
  BranchesWorkersFilters,
  BranchesWorkersHeader,
  BranchesWorkersTable,
  BranchesWorkersTerminateModal,
} from './components';
import { useBranchesWorkersList } from './hooks';

export function BranchesWorkersPage() {
  const navigate = useNavigate();
  const state = useBranchesWorkersList();

  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (state.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(state.loadError);
    if (isNetworkError) {
      return (
        <GlobalNetworkErrorState onRetry={state.retryLoad} retryLabel="Qayta urinish" />
      );
    }
    return (
      <GlobalErrorState
        description={state.loadError}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <BranchesWorkersHeader
        onCreate={() =>
          navigate(
            `/main-warehouse/branches/workers/create${
              state.selectedBranchId ? `?branchId=${state.selectedBranchId}` : ''
            }`,
          )
        }
      />

      <BranchesWorkersFilters
        branches={state.branches}
        selectedBranchId={state.selectedBranchId}
        query={state.query}
        onBranchChange={(next) => {
          state.setSelectedBranchId(next);
          if (next > 0) {
            state.setSearchParams({ branchId: String(next) }, { replace: true });
          } else {
            state.setSearchParams({}, { replace: true });
          }
        }}
        onQueryChange={state.setQuery}
        onReset={() => state.setQuery('')}
      />

      <BranchesWorkersTable
        rows={state.filteredRows}
        loading={false}
        selectedBranchId={state.selectedBranchId}
        onRowClick={state.setDetailsRow}
        onOpenBranch={(branchId) => {
          if (branchId > 0) {
            navigate(`/main-warehouse/branches/info/${branchId}`);
          }
        }}
        onEdit={(row) => {
          const params = new URLSearchParams();
          if (state.selectedBranchId > 0) {
            params.set('branchId', String(state.selectedBranchId));
          }
          navigate(
            `/main-warehouse/branches/workers/${row.id}/edit?${params.toString()}`,
          );
        }}
        onTerminate={state.setTerminateRow}
        onDelete={state.requestDeleteCheck}
      />

      <BranchesWorkersDetailsModal
        detailsRow={state.detailsRow}
        branches={state.branches}
        selectedBranchId={state.selectedBranchId}
        onClose={() => state.setDetailsRow(null)}
        onOpenBranch={(branchId) => {
          state.setDetailsRow(null);
          if (branchId > 0) navigate(`/main-warehouse/branches/info/${branchId}`);
        }}
        onEdit={(row) => {
          const params = new URLSearchParams();
          if (state.selectedBranchId > 0) {
            params.set('branchId', String(state.selectedBranchId));
          }
          state.setDetailsRow(null);
          navigate(
            `/main-warehouse/branches/workers/${row.id}/edit?${params.toString()}`,
          );
        }}
        onTerminate={(row) => {
          state.setTerminateRow(row);
          state.setDetailsRow(null);
        }}
        onDelete={(row) => {
          state.setDetailsRow(null);
          state.requestDeleteCheck(row);
        }}
      />

      <BranchesWorkersTerminateModal
        terminateRow={state.terminateRow}
        terminating={state.terminating}
        onClose={() => {
          if (state.terminating) return;
          state.setTerminateRow(null);
        }}
        onConfirm={() => {
          void state.terminateWorker();
        }}
      />

      <BranchesWorkersDeleteModal
        archiveRow={state.archiveRow}
        archiving={state.archiving}
        isDeleteCheckLoading={state.isDeleteCheckLoading}
        deleteCheck={state.deleteCheck}
        showDeleteBlockedModal={state.showDeleteBlockedModal}
        onClose={() => {
          if (state.archiving) return;
          state.closeDeleteFlow();
        }}
        onConfirm={() => {
          void state.deleteWorker();
        }}
      />

      <BranchesWorkersDeleteBlockedModal
        archiveRow={state.archiveRow}
        showDeleteBlockedModal={state.showDeleteBlockedModal}
        deleteCheck={state.deleteCheck}
        onClose={state.closeDeleteFlow}
      />
    </section>
  );
}
