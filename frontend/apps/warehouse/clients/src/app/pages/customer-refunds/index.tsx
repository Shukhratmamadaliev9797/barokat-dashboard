import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import {
  CustomerRefundCreateModal,
  CustomerRefundDetailsModal,
  CustomerRefundsFilters,
  CustomerRefundsTable,
} from './components';
import { useCustomerRefundsPage } from './hooks';

export function CustomerRefundsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const page = useCustomerRefundsPage({
    locationState: location.state,
    navigate,
    toast,
  });

  if (page.rowsLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (page.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(page.loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={page.reload} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={page.loadError}
        onRetry={page.reload}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Xaridor qo'shimcha qarzi"
        description="Xaridorning qo'shimcha qarz yozuvlarini ko'ring va yangilarini yarating."
        breadcrumbItems={[
          { label: 'Xaridorlar', onClick: () => navigate('/clients/clients') },
          {
            label: "Xaridor qo'shimcha qarzi",
            onClick: () => navigate('/clients/customer-refunds'),
          },
        ]}
        action={
          <IconOutlineButton
            label="Yangi qarz"
            size="sm"
            icon={<RefundIcon size={16} />}
            iconColor="var(--color-green)"
            onClick={() => {
              page.setEditingRefundRow(null);
              page.setIsCreateOpen(true);
            }}
          />
        }
      />

      <CustomerRefundsFilters
        clientNameFilter={page.clientNameFilter}
        paymentTypeFilter={page.paymentTypeFilter}
        fromDate={page.fromDate}
        toDate={page.toDate}
        onClientNameFilterChange={page.setClientNameFilter}
        onPaymentTypeFilterChange={page.setPaymentTypeFilter}
        onFromDateChange={page.setFromDate}
        onToDateChange={page.setToDate}
        onReset={page.resetFilters}
      />

      <CustomerRefundsTable
        rows={page.filteredRows}
        loading={false}
        onRowClick={page.setSelectedRefundRow}
        onOpenClient={(row) => navigate(`/clients/clients/${row.clientId}`)}
        onOpenActSverka={(row) =>
          navigate(`/clients/customer-akt-sverka/${row.clientId}`)
        }
        onEdit={(row) => {
          page.setEditingRefundRow(row);
          page.setIsCreateOpen(true);
        }}
        onDelete={page.setDeleteTarget}
      />

      <ArchiveConfirmModal
        isOpen={page.deleteTarget !== null}
        isLoading={page.isDeleting}
        title="Qo'shimcha qarzni o'chirish"
        message={
          page.deleteTarget
            ? `"${page.deleteTarget.clientName || `ID ${page.deleteTarget.id}`}" qo'shimcha qarz yozuvini o'chirmoqchimisiz?`
            : "Qo'shimcha qarz yozuvini o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => {
          if (page.isDeleting) return;
          page.setDeleteTarget(null);
        }}
        onConfirm={page.confirmDelete}
      />

      <CustomerRefundCreateModal
        isOpen={page.isCreateOpen}
        apiBase={page.apiBase}
        currentUser={currentUser}
        editingRefundRow={page.editingRefundRow}
        onClose={() => {
          page.setIsCreateOpen(false);
          page.setEditingRefundRow(null);
        }}
        onCreated={(row) =>
          page.setRows((prev) => {
            const exists = prev.some((item) => item.id === row.id);
            if (exists) return prev.map((item) => (item.id === row.id ? row : item));
            return [row, ...prev];
          })
        }
      />

      <CustomerRefundDetailsModal
        row={page.selectedRefundRow}
        paymentTypeLabel={(value) =>
          value === 'DOLLAR' ? 'Dollar' : value === 'KARTA' ? 'Karta' : "So'm"
        }
        onClose={() => page.setSelectedRefundRow(null)}
        onOpenClient={(row) => navigate(`/clients/clients/${row.clientId}`)}
        onOpenActSverka={(row) =>
          navigate(`/clients/customer-akt-sverka/${row.clientId}`)
        }
        onEdit={(row) => {
          page.setSelectedRefundRow(null);
          page.setEditingRefundRow(row);
          page.setIsCreateOpen(true);
        }}
        onDelete={page.setDeleteTarget}
      />
    </section>
  );
}

function RefundIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 3-6.708" />
      <path d="M3 4v4h4" />
      <path d="M13 8v8" />
      <path d="M9 12h8" />
    </svg>
  );
}
