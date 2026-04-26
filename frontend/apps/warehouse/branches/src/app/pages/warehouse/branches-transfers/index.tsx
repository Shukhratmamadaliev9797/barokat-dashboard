import { useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  useToast,
} from '@frontend-nx2/ui';
import { BranchesOrdersFilters } from '../branches-orders/components/filters';
import {
  BranchesTransfersConfirmModal,
  BranchesTransfersPageHeader,
  BranchesTransfersTable,
  BranchesTransfersTabs,
} from './components';
import {
  useBranchesTransfersActions,
  useBranchesTransfersData,
} from './hooks';
import { normalizeTransferTab } from './utils';

export function BranchesTransfersPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const handleWarning = useCallback(
    (message: string) => toast.warning(message),
    [toast],
  );
  const handleSuccess = useCallback(
    (message: string) => toast.success(message),
    [toast],
  );
  const handleError = useCallback(
    (message: string) => toast.error(message),
    [toast],
  );
  const activeTab = useMemo(
    () => normalizeTransferTab(searchParams.get('tab')),
    [searchParams],
  );

  const data = useBranchesTransfersData({
    activeTab,
    onWarning: handleWarning,
  });

  const actions = useBranchesTransfersActions({
    onReload: data.reload,
    onSuccess: handleSuccess,
    onError: handleError,
  });

  const panelStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;

  if (data.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (data.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(data.loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={data.reload} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={data.loadError}
        onRetry={data.reload}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <BranchesTransfersPageHeader
        onCreate={() => navigate('/main-warehouse/branches/transfers/new')}
      />

      <BranchesOrdersFilters
        branchId={data.branchIdFilter}
        onBranchIdChange={data.setBranchIdFilter}
        branchOptions={data.branchOptions}
        fromDate={data.fromDate}
        toDate={data.toDate}
        onFromDateChange={data.setFromDate}
        onToDateChange={data.setToDate}
        onReset={() => {
          data.setBranchIdFilter('');
          data.setFromDate('');
          data.setToDate('');
        }}
      />

      <BranchesTransfersTabs
        activeTab={activeTab}
        panelStyle={panelStyle}
        onSelect={(tab) => {
          const next = new URLSearchParams(searchParams);
          next.set('tab', tab);
          setSearchParams(next);
        }}
      />

      <BranchesTransfersTable
        rows={data.filteredRows}
        loading={false}
        activeTab={activeTab}
        pendingIds={actions.pendingIds}
        onEdit={(row) =>
          navigate(`/main-warehouse/branches/transfers/${row.transferId}/edit`)
        }
        onCancel={(row) => actions.setConfirmAction({ row, type: 'cancel' })}
        onArchive={(row) => actions.setConfirmAction({ row, type: 'archive' })}
        onRowClick={(row) =>
          navigate(
            `/main-warehouse/branches/transfers/${row.transferId}?transferId=${row.transferId}&branchId=${row.branchId}`,
          )
        }
      />

      <BranchesTransfersConfirmModal
        confirmAction={actions.confirmAction}
        pendingIds={actions.pendingIds}
        onClose={() => {
          if (
            actions.confirmAction &&
            actions.pendingIds.has(actions.confirmAction.row.transferId)
          ) {
            return;
          }
          actions.setConfirmAction(null);
        }}
        onConfirm={async () => {
          if (!actions.confirmAction) return;
          await actions.runRowAction(
            actions.confirmAction.row,
            actions.confirmAction.type,
          );
          actions.setConfirmAction(null);
        }}
      />
    </section>
  );
}
