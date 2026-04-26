import {
  BackButton,
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  StatusBadge,
  useToast,
} from '@frontend-nx2/ui';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BranchesPageHeader } from '../../../../components/branches-page-header';
import { useBranchesOrderDetails } from '../hooks/use-branches-order-details';
import { statusLabel } from '../view-utils';
import { BranchesOrderItemsTable } from './items-table';
import { BranchesOrderDetailsHeaderActions } from './branches-order-details-header-actions';
import { BranchesOrderDetailsMainInfo } from './branches-order-details-main-info';

export function BranchesOrderRequestDetailsView({ orderId }: { orderId?: string }) {
  const navigate = useNavigate();
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const state = useBranchesOrderDetails(orderId);

  const panelStrongStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
    color: 'var(--color-title)',
  } as const;

  useEffect(() => {
    if (!state.statusError) return;
    toastRef.current.error(state.statusError);
  }, [state.statusError]);

  if (state.prefillLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (!state.order) {
    const normalizedError = String(state.prefillError ?? '').toLowerCase();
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
      return (
        <Global404State
          onRetry={state.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }

    if (state.prefillError && isNetworkError) {
      return (
        <GlobalNetworkErrorState
          onRetry={state.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }

    if (state.prefillError) {
      return (
        <GlobalErrorState
          description={state.prefillError}
          onRetry={state.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }

    return <Global404State onRetry={state.retryLoad} retryLabel="Qayta urinish" />;
  }

  const handleStatusChange = async (next: 'approved' | 'rejected') => {
    const success = await state.updateStatus(next);
    if (!success) return;

    navigate(
      `/main-warehouse/branches/orders?tab=${next === 'approved' ? 'tasdiqlangan' : 'sorovlar'}`,
    );
  };

  return (
    <section className="space-y-4">
      <BranchesPageHeader
        title={state.requestTypeLabel}
        titleBadge={
          <StatusBadge
            status={state.requestStatus}
            label={statusLabel(state.requestStatus)}
          />
        }
        description={`Buyurtma raqami: ${state.requestNumber || state.order.documentNumber}`}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 5h16M4 12h16M4 19h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={
          <BackButton onClick={() => navigate('/main-warehouse/branches/orders')} />
        }
      />

      <div className="flex justify-end pt-3">
        <BranchesOrderDetailsHeaderActions
          requestStatus={state.requestStatus}
          statusUpdating={state.statusUpdating}
          requestId={state.order.id}
          onApprove={() => void handleStatusChange('approved')}
          onReject={() => void handleStatusChange('rejected')}
          onEdit={(requestId) =>
            navigate(`/main-warehouse/branches/orders/${requestId}/edit`)
          }
          onBack={() => navigate('/main-warehouse/branches/orders')}
          showBack={false}
        />
      </div>

      <BranchesOrderDetailsMainInfo
        order={state.order}
        panelStrongStyle={panelStrongStyle}
        sourceWarehouseId={state.sourceWarehouseId}
        requestedByLabel={state.requestedByLabel}
      />

      <BranchesOrderItemsTable order={state.order} orderItemsSum={state.orderItemsSum} />
    </section>
  );
}
