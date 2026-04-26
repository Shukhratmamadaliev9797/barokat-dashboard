import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  BackButton,
  EyeIcon,
  IconOutlineButton,
  PageHeader,
  SectionContainer,
  Typography,
  UsersIcon,
  useToast,
} from '@frontend-nx2/ui';
import { useSelector } from 'react-redux';
import { clientsApiBase } from '../../../services/clients.api';
import { ClientBalancePanel } from '../components/client-balance-panel';
import { CustomerPaymentCreateModal } from '../../customer-payments/components/create-modal';
import { CustomerRefundCreateModal } from '../../customer-refunds/components/create/create-modal';
import { AssignWorkerModal } from './components/assign-worker-modal';
import { ClientDetailMainInfo } from './components/client-detail-main-info';
import { useClientDetailPage } from './hooks/use-client-detail-page';

export function ClientDetailPage() {
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const navigate = useNavigate();
  const { id } = useParams();
  const clientId = Number(id ?? 0);
  const apiBase = clientsApiBase();
  const [isCustomerPaymentOpen, setIsCustomerPaymentOpen] = useState(false);
  const [isCustomerRefundOpen, setIsCustomerRefundOpen] = useState(false);

  const page = useClientDetailPage({
    apiBase,
    clientId,
    toast,
  });

  if (page.loading) {
    return (
      <section>
        <Typography variant="caption" tone="muted">
          Yuklanmoqda...
        </Typography>
      </section>
    );
  }

  if (!page.client) {
    return (
      <section className="space-y-4">
        <BackButton onClick={() => navigate('/clients/clients')} />
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Xaridor tafsilotlari"
        description="Xaridor ma'lumotlari va balans holati."
        breadcrumbItems={[
          { label: 'Xaridorlar', onClick: () => navigate('/clients/clients') },
          { label: 'Xaridor tafsilotlari' },
        ]}
        action={<BackButton onClick={() => navigate('/clients/clients')} />}
      />

      <div className="flex flex-wrap items-center justify-end gap-2">
        <IconOutlineButton
          label="Yangi qarz"
          size="sm"
          icon={<ClientDebtIcon size={16} />}
          iconColor="var(--color-red)"
          onClick={() => setIsCustomerRefundOpen(true)}
        />
        <IconOutlineButton
          label="Xaridor to'lovi"
          size="sm"
          icon={<ClientPaymentIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={() => setIsCustomerPaymentOpen(true)}
        />
        <IconOutlineButton
          label="Akt-sverka"
          size="sm"
          icon={<EyeIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          onClick={() => navigate(`/clients/customer-akt-sverka/${clientId}`)}
        />
        <IconOutlineButton
          label={
            page.client.assignedUserId
              ? 'Hodimni almashtirish'
              : 'Hodim biriktirish'
          }
          size="sm"
          icon={<UsersIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={() => void page.openAssignModal()}
        />
      </div>

      <ClientDetailMainInfo client={page.client} />

      <SectionContainer label="Balans" labelTone="title">
        <ClientBalancePanel
          title="Balans"
          subtitle="Xaridor bo'yicha qarz va haqq holati."
          emptyText="Balans ma'lumotlari topilmadi."
          balance={page.balance}
          aktSverka={page.aktSverka}
          showHeader={false}
          wrapInCard={false}
        />
      </SectionContainer>

      <AssignWorkerModal
        isOpen={page.assignModalOpen}
        assigning={page.assigning}
        title={
          page.client.assignedUserId
            ? 'Hodimni almashtirish'
            : 'Hodim biriktirish'
        }
        workers={page.workers}
        selectedWorkerId={page.selectedWorkerId}
        onClose={() => page.setAssignModalOpen(false)}
        onSave={() => void page.saveAssignedWorker()}
        onWorkerChange={page.setSelectedWorkerId}
      />

      <CustomerPaymentCreateModal
        isOpen={isCustomerPaymentOpen}
        apiBase={apiBase}
        currentUser={currentUser}
        initialClient={{
          id: page.client.id,
          name:
            `${String(page.client.name ?? '').trim()} ${String(page.client.surname ?? '').trim()}`.trim() ||
            `#${page.client.id}`,
        }}
        onClose={() => setIsCustomerPaymentOpen(false)}
        onCreated={() => {
          void page.loadClient();
        }}
      />

      <CustomerRefundCreateModal
        isOpen={isCustomerRefundOpen}
        apiBase={apiBase}
        currentUser={currentUser}
        initialClient={{
          id: page.client.id,
          name:
            `${String(page.client.name ?? '').trim()} ${String(page.client.surname ?? '').trim()}`.trim() ||
            `#${page.client.id}`,
        }}
        onClose={() => setIsCustomerRefundOpen(false)}
        onCreated={() => {
          void page.loadClient();
        }}
      />
    </section>
  );
}

function ClientPaymentIcon({ size = 16 }: { size?: number }) {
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

function ClientDebtIcon({ size = 16 }: { size?: number }) {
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
