import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  StatusBadge,
  useToast,
} from '@frontend-nx2/ui';
import { useBranchesTransferDetails } from './hooks/use-branches-transfer-details';
import {
  BranchesTransferDetailsCancelModal,
  BranchesTransferDetailsHeader,
  BranchesTransferDetailsLinesTable,
  BranchesTransferDetailsMainInfo,
  BranchesTransferDetailsSummary,
} from './components';
import { transferStatusLabel } from './utils';

export function BranchesTransferDetailsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { transferId } = useParams<{ transferId: string }>();
  const [searchParams] = useSearchParams();
  const id = Number(transferId ?? 0);
  const branchId = Number(searchParams.get('branchId') ?? 0);

  const state = useBranchesTransferDetails({
    id,
    branchId,
    onSuccess: (message) => toast.success(message),
    onError: (message) => toast.error(message),
  });

  const panelStrongStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
    color: 'var(--color-title)',
  } as const;

  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (state.error) {
    const normalizedError = state.error.toLowerCase();
    const isNotFound =
      normalizedError.includes('topilmadi') ||
      normalizedError.includes('not found') ||
      normalizedError.includes('404');
    const isNetworkError =
      normalizedError.includes('fetch') ||
      normalizedError.includes('network') ||
      normalizedError.includes('connection') ||
      normalizedError.includes('timeout');

    if (isNotFound) {
      return <Global404State onRetry={state.retryLoad} retryLabel="Qayta urinish" />;
    }
    if (isNetworkError) {
      return (
        <GlobalNetworkErrorState onRetry={state.retryLoad} retryLabel="Qayta urinish" />
      );
    }
    return (
      <GlobalErrorState
        description={state.error}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <BranchesTransferDetailsHeader
        id={id}
        titleBadge={
          state.item ? (
            <StatusBadge
              status={state.item.status}
              label={transferStatusLabel(state.item.status)}
            />
          ) : null
        }
        onBack={() => navigate('/main-warehouse/branches/transfers')}
      />

      {state.item?.status === 'transferred' ? (
        <div className="flex justify-end pt-3">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <IconOutlineButton
              label="Tahrirlash"
              size="sm"
              icon={<EditActionIcon size={16} />}
              iconColor="var(--color-cyan)"
              onClick={() => navigate(`/main-warehouse/branches/transfers/${id}/edit`)}
            />
            <IconOutlineButton
              label="Bekor qilish"
              size="sm"
              icon={<CancelActionIcon size={16} />}
              iconColor="var(--color-red)"
              disabled={state.statusUpdating}
              onClick={() => state.setConfirmCancelOpen(true)}
            />
          </div>
        </div>
      ) : null}

      <BranchesTransferDetailsMainInfo
        item={state.item}
        panelStrongStyle={panelStrongStyle}
      />

      <BranchesTransferDetailsLinesTable rows={state.rows} loading={false} />

      <BranchesTransferDetailsSummary
        item={state.item}
        productTypesCount={state.productTypesCount}
        totalQuantity={state.totalQuantity}
        totalAmount={state.totalAmount}
        panelStrongStyle={panelStrongStyle}
      />

      <BranchesTransferDetailsCancelModal
        isOpen={state.confirmCancelOpen}
        isLoading={state.statusUpdating}
        onClose={() => state.setConfirmCancelOpen(false)}
        onConfirm={state.confirmCancel}
      />
    </section>
  );
}

function EditActionIcon({ size = 16 }: { size?: number }) {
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
      <path d="m18 2 4 4-12 12-4 1 1-4L18 2Z" />
      <path d="M14 6l4 4" />
    </svg>
  );
}

function CancelActionIcon({ size = 16 }: { size?: number }) {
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
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
