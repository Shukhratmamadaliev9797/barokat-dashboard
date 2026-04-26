import {
  ArchiveConfirmModal,
  BackButton,
  ContainerCard,
  InfoModal,
  Typography,
} from '@frontend-nx2/ui';
import { useNavigate, useParams } from 'react-router-dom';
import { BranchesPageHeader } from '../../../../components/branches-page-header';
import { useBranchDeleteFlow, useBranchesDetailsData } from '../hooks';
import { BranchesDetailsBalanceSection } from './branches-details-balance-section';
import { BranchesDetailsBasicInfoSection } from './branches-details-basic-info-section';
import { BranchesDetailsHeaderActions } from './branches-details-header-actions';
import { BranchesDetailsWorkersTable } from './workers-table';

export function BranchesDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const branchId = Number(id);

  const {
    balanceLoading,
    balanceRows,
    branch,
    fullAddress,
    hasLoadError,
    loading,
    workers,
  } = useBranchesDetailsData({ branchId });

  const {
    closeDeleteModals,
    confirmDelete,
    deleteBlockedMessage,
    deleteCheck,
    deleteTarget,
    isDeleteCheckLoading,
    isDeleting,
    showDeleteBlockedModal,
    triggerDeleteFlow,
  } = useBranchDeleteFlow({ branch });

  return (
    <section className="space-y-5">
      <BranchesPageHeader
        title="Fillial ma'lumotlari"
        description="Fillialning asosiy ma'lumotlari, balansi va hodimlari."
        icon={<HeaderIcon />}
        action={<BackButton onClick={() => navigate('/main-warehouse/branches/info')} />}
      />
      <BranchesDetailsHeaderActions
        isDeleteCheckLoading={isDeleteCheckLoading}
        hasBranch={Boolean(branch)}
        onEdit={() => navigate(`/main-warehouse/branches/edit/${branchId}`)}
        onOpenAktSverka={() =>
          navigate(`/main-warehouse/reports/branch-akt-sverka/${branchId}`)
        }
        onDelete={() => {
          void triggerDeleteFlow();
        }}
      />

      {loading ? (
        <ContainerCard>
          <Typography variant="p" tone="muted">
            Yuklanmoqda...
          </Typography>
        </ContainerCard>
      ) : null}

      {!loading && hasLoadError ? (
        <ContainerCard>
          <Typography variant="p" tone="warning">
            Ma&apos;lumot yuklanmadi
          </Typography>
        </ContainerCard>
      ) : null}

      {!loading && branch ? (
        <>
          <BranchesDetailsBasicInfoSection branch={branch} fullAddress={fullAddress} />
          <BranchesDetailsWorkersTable workers={workers} />
          <BranchesDetailsBalanceSection
            balanceRows={balanceRows}
            balanceLoading={balanceLoading}
          />
        </>
      ) : null}

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null && !isDeleteCheckLoading && Boolean(deleteCheck?.canDelete)}
        isLoading={isDeleting}
        title="Fillialni o'chirish"
        message="Ushbu fillialni hard delete qilmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
        status="danger"
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={closeDeleteModals}
        onConfirm={() => {
          void confirmDelete();
        }}
      />

      <InfoModal
        isOpen={showDeleteBlockedModal}
        onClose={closeDeleteModals}
        title="O'chirib bo'lmaydi"
        status="danger"
        message={deleteBlockedMessage}
        buttonLabel="Tushunarli"
      />
    </section>
  );
}

function HeaderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 20a7 7 0 0 1 14 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
