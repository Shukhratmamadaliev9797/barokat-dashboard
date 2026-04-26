import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { BranchesPaymentsFilters } from './components/filters';
import { BranchesPaymentsPageHeader } from './components/page-header';
import { BranchesPaymentsTable } from './components/payments-table';
import { BranchesPaymentsDetailsModal } from './components/details-modal';
import { BranchesPaymentsPaymentModal } from './components/payment-modal';
import { useBranchesPaymentsData } from './hooks/use-branches-payments-data';
import { useBranchesPaymentsActions } from './hooks/use-branches-payments-actions';

export function BranchesPaymentsPage() {
  const navigate = useNavigate();
  const data = useBranchesPaymentsData();
  const actions = useBranchesPaymentsActions({
    branchById: data.branchById,
    setRows: data.setRows,
  });

  if (data.isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (data.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(data.loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={data.retryLoad} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={data.loadError}
        onRetry={data.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <BranchesPaymentsPageHeader onCreate={actions.openCreateModal} />

      <BranchesPaymentsFilters
        branches={data.branches}
        branchIdFilter={data.branchIdFilter}
        paymentTypeFilter={data.paymentTypeFilter}
        statusFilter={data.statusFilter}
        fromDate={data.fromDate}
        toDate={data.toDate}
        onBranchIdFilterChange={data.setBranchIdFilter}
        onPaymentTypeFilterChange={data.setPaymentTypeFilter}
        onStatusFilterChange={data.setStatusFilter}
        onFromDateChange={data.setFromDate}
        onToDateChange={data.setToDate}
        onReset={data.resetFilters}
      />

      <BranchesPaymentsTable
        rows={data.filteredRows}
        isLoading={false}
        onRowClick={actions.setDetailsRow}
        onOpenBranch={(row) =>
          navigate(`/main-warehouse/branches/info/${row.branchId}`)
        }
        onOpenAktSverka={(row) =>
          navigate(`/main-warehouse/reports/branch-akt-sverka/${row.branchId}`)
        }
        onEdit={(row) => actions.openEditModal(row)}
        onDelete={actions.setConfirmDeleteRow}
      />

      <BranchesPaymentsDetailsModal
        row={actions.detailsRow}
        onClose={() => actions.setDetailsRow(null)}
        onOpenBranch={(row) => navigate(`/main-warehouse/branches/info/${row.branchId}`)}
        onOpenAktSverka={(row) =>
          navigate(`/main-warehouse/reports/branch-akt-sverka/${row.branchId}`)
        }
        onEdit={(row) => actions.openEditModal(row, true)}
        onDelete={(row) => {
          actions.setConfirmDeleteRow(row);
          actions.setDetailsRow(null);
        }}
      />

      <ArchiveConfirmModal
        isOpen={actions.confirmDeleteRow !== null}
        isLoading={actions.deletingPaymentId !== null}
        title="To'lovni o'chirish"
        message="Ushbu to'lovni o'chirishni tasdiqlaysizmi?"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => {
          if (actions.deletingPaymentId !== null) return;
          actions.setConfirmDeleteRow(null);
        }}
        onConfirm={actions.confirmDelete}
      />

      <BranchesPaymentsPaymentModal
        isOpen={actions.isCreateOpen}
        editingRow={actions.editingPaymentRow}
        isSaving={actions.isSavingPayment}
        balanceLoading={actions.balanceLoading}
        infoItems={actions.infoItems}
        selectedBranchName={actions.selectedBranchName}
        paymentMethod={actions.paymentMethod}
        amount={actions.amount}
        note={actions.note}
        currentBalances={actions.currentBalances}
        remainBalances={actions.remainBalances}
        branchSearchOpen={actions.branchSearchOpen}
        branches={data.branches}
        selectedBranchId={actions.branchId}
        onOpenBranchSearch={() => actions.setBranchSearchOpen(true)}
        onCloseBranchSearch={() => actions.setBranchSearchOpen(false)}
        onSelectBranch={actions.setBranchId}
        onPaymentMethodChange={actions.setPaymentMethod}
        onAmountChange={actions.setAmount}
        onNoteChange={actions.setNote}
        branchFieldError={actions.branchFieldError}
        amountFieldError={actions.amountFieldError}
        onClose={actions.closePaymentModal}
        onSubmit={actions.savePayment}
      />
    </section>
  );
}
