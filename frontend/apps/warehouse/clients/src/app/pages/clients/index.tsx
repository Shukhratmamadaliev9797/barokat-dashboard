import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  InfoModal,
  PageHeader,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clientsApiBase } from '../../services/clients.api';
import { ClientsFilters } from './components/clients-filters';
import { ClientsTable } from './components/table';
import { useClientDeleteFlow } from './hooks/use-client-delete-flow';
import { useClientsPage } from './hooks/use-clients-page';
import { CustomerPaymentCreateModal } from '../customer-payments/components/create-modal';
import { CustomerRefundCreateModal } from '../customer-refunds/components/create/create-modal';

export function ClientsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const apiBase = clientsApiBase();
  const { query, setQuery, rows, loading, loadError, reload } = useClientsPage(apiBase);
  const [selectedClientForPayment, setSelectedClientForPayment] = useState<{
    id: number;
    name: string;
  } | null>(null);
  const [selectedClientForDebt, setSelectedClientForDebt] = useState<{
    id: number;
    name: string;
  } | null>(null);

  const deleteFlow = useClientDeleteFlow({
    apiBase,
    rows,
    toast,
    reload,
  });

  if (loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={reload} retryLabel="Qayta urinish" />;
    }
    return <GlobalErrorState description={loadError} onRetry={reload} retryLabel="Qayta urinish" />;
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Xaridorlar"
        description="Xaridorlar ro'yxatini ko'ring va yangilarini qo'shing."
        breadcrumbItems={[
          { label: 'Xaridorlar', onClick: () => navigate('/clients/clients') },
          { label: "Xaridorlar ro'yxati" },
        ]}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        }
        action={
          <IconOutlineButton
            label="Yangi xaridor qo'shish"
            size="sm"
            icon={<AddClientIcon size={16} />}
            iconColor="var(--color-green)"
            onClick={() => navigate('/clients/clients/new')}
          />
        }
      />

      <ClientsFilters
        query={query}
        onQueryChange={setQuery}
        onReset={() => setQuery('')}
      />

      <ClientsTable
        rows={rows}
        loading={loading}
        onOpen={(id) => navigate(`/clients/clients/${id}`)}
        onEdit={(id) => navigate(`/clients/clients/${id}/edit`)}
        onDelete={(id) => {
          void deleteFlow.requestHardDelete(id);
        }}
        onOpenAktSverka={(id) => navigate(`/clients/customer-akt-sverka/${id}`)}
        onCustomerPayment={(client) =>
          setSelectedClientForPayment({
            id: client.id,
            name:
              `${String(client.name ?? '').trim()} ${String(client.surname ?? '').trim()}`.trim() ||
              `#${client.id}`,
          })
        }
        onCustomerDebt={(client) =>
          setSelectedClientForDebt({
            id: client.id,
            name:
              `${String(client.name ?? '').trim()} ${String(client.surname ?? '').trim()}`.trim() ||
              `#${client.id}`,
          })
        }
      />

      <ArchiveConfirmModal
        isOpen={deleteFlow.deleteTarget !== null && !deleteFlow.showDeleteBlockedModal}
        isLoading={deleteFlow.isDeleting}
        confirmDisabled={
          deleteFlow.isDeleteCheckLoading ||
          !deleteFlow.deleteCheck ||
          !deleteFlow.deleteCheck.canDelete
        }
        title="Xaridorni o'chirish"
        message={
          deleteFlow.deleteTarget
            ? `"${deleteFlow.deleteTargetName || `ID ${deleteFlow.deleteTarget.id}`}" xaridorini o'chirmoqchimisiz?`
            : "Xaridorni o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={deleteFlow.closeDeleteModals}
        onConfirm={() => {
          void deleteFlow.confirmHardDelete();
        }}
      >
        {deleteFlow.isDeleteCheckLoading ? (
          <Typography as="p" variant="caption" tone="muted">
            O'chirishdan oldin holat tekshirilmoqda...
          </Typography>
        ) : null}
        <div
          className="rounded-lg border p-2"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <Typography as="p" variant="caption" tone="muted">
            Bu amal qaytarilmaydi va xaridor to&apos;liq hard delete qilinadi.
          </Typography>
        </div>
      </ArchiveConfirmModal>

      <InfoModal
        isOpen={deleteFlow.deleteTarget !== null && deleteFlow.showDeleteBlockedModal}
        onClose={deleteFlow.closeDeleteModals}
        title="O'chirib bo'lmaydi"
        status="danger"
        widthClassName="max-w-md"
        message={
          deleteFlow.deleteTarget
            ? `"${deleteFlow.deleteTargetName || `ID ${deleteFlow.deleteTarget.id}`}" xaridorida bog'langan ma'lumotlar bor.`
            : "Xaridorda bog'langan ma'lumotlar bor."
        }
        buttonLabel="Tushunarli"
        onButtonClick={deleteFlow.closeDeleteModals}
      >
        <div className="space-y-1">
          {(deleteFlow.deleteCheck?.reasons ?? []).map((reason, index) => (
            <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
              - {reason}
            </Typography>
          ))}
        </div>
      </InfoModal>

      <CustomerPaymentCreateModal
        isOpen={selectedClientForPayment !== null}
        apiBase={apiBase}
        currentUser={currentUser}
        initialClient={selectedClientForPayment}
        onClose={() => setSelectedClientForPayment(null)}
        onCreated={() => {
          void reload();
        }}
      />

      <CustomerRefundCreateModal
        isOpen={selectedClientForDebt !== null}
        apiBase={apiBase}
        currentUser={currentUser}
        initialClient={selectedClientForDebt}
        onClose={() => setSelectedClientForDebt(null)}
        onCreated={() => {
          void reload();
        }}
      />
    </section>
  );
}

function AddClientIcon({ size = 16 }: { size?: number }) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6" />
      <path d="M16 11h6" />
    </svg>
  );
}
