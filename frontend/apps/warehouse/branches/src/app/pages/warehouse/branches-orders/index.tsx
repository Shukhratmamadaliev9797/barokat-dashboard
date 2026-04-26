import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  useToast,
} from '@frontend-nx2/ui';
import { type RequestOrderRow } from './types';
import {
  BranchesOrdersFilters,
  BranchesOrdersModals,
  BranchesOrdersPageHeader,
  BranchesOrdersTable,
  BranchesOrdersTabs,
} from './components';
import {
  useBranchesOrdersActions,
  useBranchesOrdersActiveTab,
  useBranchesOrdersPage,
} from './hooks';

export function BranchesOrdersPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const { activeTab, setActiveTab } = useBranchesOrdersActiveTab();

  const {
    branchIdFilter,
    setBranchIdFilter,
    requestTypeFilter,
    setRequestTypeFilter,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    filteredRows,
    loading,
    loadError,
    partialWarning,
    branchOptions,
    reload,
    retryLoad,
  } = useBranchesOrdersPage(activeTab);

  const {
    pendingRequestIds,
    archiveTarget,
    statusConfirmTarget,
    setArchiveTarget,
    setStatusConfirmTarget,
    runStatusAction,
    handleApprove,
    handleReject,
    handleCancel,
    handleArchive,
  } = useBranchesOrdersActions(reload);

  const lastWarningRef = useRef('');
  useEffect(() => {
    if (!partialWarning || partialWarning === lastWarningRef.current) return;
    lastWarningRef.current = partialWarning;
    toastRef.current.warning(partialWarning);
  }, [partialWarning]);

  const panelStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;

  const openRequest = (row: RequestOrderRow) => {
    const params = new URLSearchParams({
      requestId: String(row.requestId),
      branchId: String(row.branchId),
    });
    navigate(`/main-warehouse/branches/orders/${row.requestId}?${params.toString()}`);
  };

  const editRequest = (row: RequestOrderRow) => {
    navigate(`/main-warehouse/branches/orders/${row.requestId}/edit`);
  };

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
      <BranchesOrdersPageHeader
        onAddOrder={() => navigate('/main-warehouse/branches/orders/new')}
      />

      <BranchesOrdersFilters
        branchId={branchIdFilter}
        onBranchIdChange={setBranchIdFilter}
        requestType={requestTypeFilter}
        onRequestTypeChange={setRequestTypeFilter}
        showRequestTypeFilter={activeTab !== 'sorovlar'}
        branchOptions={branchOptions}
        fromDate={fromDate}
        toDate={toDate}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onReset={() => {
          setBranchIdFilter('');
          setRequestTypeFilter('');
          setFromDate('');
          setToDate('');
        }}
      />

      <BranchesOrdersTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        panelStyle={panelStyle}
      />

      <BranchesOrdersTable
        rows={filteredRows}
        loading={false}
        error=""
        activeTab={activeTab}
        pendingRequestIds={pendingRequestIds}
        onOpenRequest={openRequest}
        onEditRequest={editRequest}
        onApproveRequest={handleApprove}
        onRejectRequest={handleReject}
        onCancelRequest={handleCancel}
      />

      <BranchesOrdersModals
        statusConfirmTarget={statusConfirmTarget}
        archiveTarget={archiveTarget}
        pendingRequestIds={pendingRequestIds}
        onCloseStatusModal={() => {
          if (
            statusConfirmTarget &&
            pendingRequestIds.has(statusConfirmTarget.row.requestId)
          ) {
            return;
          }
          setStatusConfirmTarget(null);
        }}
        onConfirmStatusModal={async () => {
          if (!statusConfirmTarget) return;
          await runStatusAction(
            statusConfirmTarget.row,
            statusConfirmTarget.nextStatus,
          );
          setStatusConfirmTarget(null);
        }}
        onCloseArchiveModal={() => {
          if (archiveTarget && pendingRequestIds.has(archiveTarget.requestId)) {
            return;
          }
          setArchiveTarget(null);
        }}
        onConfirmArchiveModal={async () => {
          if (!archiveTarget) return;
          await handleArchive(archiveTarget);
          setArchiveTarget(null);
        }}
      />
    </section>
  );
}
