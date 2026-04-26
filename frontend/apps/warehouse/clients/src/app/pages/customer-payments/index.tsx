import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  IconOutlineButton,
  PageHeader,
} from '@frontend-nx2/ui';
import type { CustomerPaymentItem } from '../../services/clients.api';
import { CustomerPaymentCreateModal } from './components/create-modal';
import { CustomerPaymentsDetailsModal } from './components/customer-payments-details-modal';
import { CustomerPaymentsFilters } from './components/customer-payments-filters';
import { createCustomerPaymentColumns } from './components/customer-payments-table-columns';
import { useCustomerPaymentsPage } from './hooks/use-customer-payments-page';

export function CustomerPaymentsPage() {
  const navigate = useNavigate();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const page = useCustomerPaymentsPage();
  const [detailsRow, setDetailsRow] = useState<CustomerPaymentItem | null>(null);
  const [editingPaymentRow, setEditingPaymentRow] =
    useState<CustomerPaymentItem | null>(null);
  const [initialClient, setInitialClient] = useState<{
    id: number;
    name: string;
  } | null>(null);

  const columns = createCustomerPaymentColumns(
    page.t,
    page.labels,
    (row) => navigate(`/clients/clients/${row.clientId}`),
    (row) => navigate(`/clients/customer-akt-sverka/${row.clientId}`),
    (row) => {
      setInitialClient({
        id: row.clientId,
        name: row.clientName || `#${row.clientId}`,
      });
      setEditingPaymentRow(row);
      page.setIsCreateOpen(true);
    },
    (row) => page.setDeleteTarget(row),
  );

  if (page.isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (page.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(page.loadError);
    if (isNetworkError) {
      return (
        <GlobalNetworkErrorState
          onRetry={page.loadPayments}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={page.loadError}
        onRetry={page.loadPayments}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title={page.t('app.clients.customerPayment.title')}
        description={page.t('app.clients.customerPayment.table.empty')}
        breadcrumbItems={[
          { label: 'Xaridorlar', onClick: () => navigate('/clients/clients') },
          {
            label: "Xaridordan to'lovlar",
            onClick: () => navigate('/clients/customer-payments'),
          },
        ]}
        action={
          <IconOutlineButton
            label={page
              .t('app.clients.customerPayment.add')
              .replace(/^\+\s*/, '')}
            size="sm"
            icon={<PaymentIcon size={16} />}
            iconColor="var(--color-green)"
            onClick={() => {
              setInitialClient(null);
              setEditingPaymentRow(null);
              page.setIsCreateOpen(true);
            }}
          />
        }
      />

      <CustomerPaymentsFilters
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

      <InfoListTable
        columns={columns}
        rows={page.filteredItems}
        rowKey={(row: CustomerPaymentItem) => row.id}
        isLoading={false}
        loadingLabel={page.t('app.clients.customerPayment.table.loading')}
        emptyLabel={page.t('app.clients.customerPayment.table.empty')}
        showCodeColumn={false}
        onRowClick={(row: CustomerPaymentItem) => setDetailsRow(row)}
      />

      <CustomerPaymentCreateModal
        isOpen={page.isCreateOpen}
        apiBase={page.apiBase}
        currentUser={currentUser}
        initialClient={initialClient}
        editingPaymentRow={editingPaymentRow}
        onClose={() => {
          page.setIsCreateOpen(false);
          setInitialClient(null);
          setEditingPaymentRow(null);
        }}
        onCreated={(created) =>
          page.setItems((prev) => {
            const exists = prev.some((item) => item.id === created.id);
            if (exists) return prev.map((item) => (item.id === created.id ? created : item));
            return [created, ...prev];
          })
        }
      />

      <ArchiveConfirmModal
        isOpen={page.deleteTarget !== null}
        isLoading={page.isDeleting}
        title="To'lovni o'chirish"
        message={
          page.deleteTarget
            ? `"${page.deleteTarget.clientName || `ID ${page.deleteTarget.id}`}" yozuvini o'chirmoqchimisiz?`
            : "To'lov yozuvini o'chirmoqchimisiz?"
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

      <CustomerPaymentsDetailsModal
        isOpen={detailsRow !== null}
        row={detailsRow}
        paymentTypeLabel={(value) => page.labels.paymentType[value] ?? value}
        onClose={() => setDetailsRow(null)}
        onDelete={(row) => page.setDeleteTarget(row)}
      />
    </section>
  );
}

function PaymentIcon({ size = 16 }: { size?: number }) {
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
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
      <path d="M2.5 10h19" />
      <circle cx="17.5" cy="14.5" r="1.5" />
    </svg>
  );
}
