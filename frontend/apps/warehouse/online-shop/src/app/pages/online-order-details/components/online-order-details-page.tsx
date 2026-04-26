import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  BackButton,
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  Typography,
} from '@frontend-nx2/ui';
import {
  onlineOrdersPanelStyle,
} from '../../online-orders/styles/online-orders.styles';
import { useOnlineOrderDetails } from '../hooks/use-online-order-details';
import {
  refundStatusBadgeStyle,
  refundStatusLabel,
  statusBadgeStyle,
  statusLabel,
} from '../constants/online-order-details.status';
import { OnlineOrderDetailsLinesTable } from './online-order-details-lines-table';
import { OnlineOrderDetailsPayment } from './online-order-details-payment';
import { OnlineOrderDetailsSections } from './online-order-details-sections';
import { OnlineOrderDetailsRefundActions } from './online-order-details-refund-actions';
import { OnlineOrderDetailsStatusActions } from './online-order-details-status-actions';

type ConfirmAction = 'deliver' | 'cancel' | null;

export function OnlineOrderDetailsPageContent() {
  const navigate = useNavigate();
  const { orderId, refundId } = useParams<{ orderId: string; refundId?: string }>();
  const [searchParams] = useSearchParams();
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const pathRefundId = refundId?.trim() || null;
  const queryRefundId = searchParams.get('refundId');
  const activeRefundId = pathRefundId ?? queryRefundId;
  const fromContext = pathRefundId ? 'refunds' : searchParams.get('from');
  const state = useOnlineOrderDetails(orderId, {
    from: fromContext,
    refundId: activeRefundId,
  });
  const backPath = state.fromRefunds ? '/online-shop/refunds' : '/online-shop/orders';

  const confirmMeta = useMemo(() => {
    const isDeliverAction = confirmAction === 'deliver';
    return {
      isDeliverAction,
      title: isDeliverAction
        ? 'Buyurtmani yetkazib berildi deb belgilash'
        : 'Buyurtmani bekor qilish',
      message: isDeliverAction
        ? "Bu amal buyurtma holatini 'Yetkazildi' ga o'tkazadi. Davom etasizmi?"
        : 'Bu amal buyurtmani bekor qiladi. Davom etasizmi?',
    };
  }, [confirmAction]);

  const handleBack = () => navigate(backPath);

  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (!state.order) {
    const message = state.error || "Buyurtma mavjud emas yoki o'chirilgan.";
    const normalized = message.toLowerCase();
    const isNotFound =
      normalized.includes('topilmadi') ||
      normalized.includes('not found') ||
      normalized.includes('404');
    const isNetworkError =
      normalized.includes('fetch') ||
      normalized.includes('network') ||
      normalized.includes('connection') ||
      normalized.includes('timeout');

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
        description={message}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title={`Buyurtma #${state.order.documentNumber}`}
        titleBadge={
          !state.refundContext ? (
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={statusBadgeStyle(state.order.status)}
            >
              {statusLabel(state.order.status)}
            </span>
          ) : (
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={refundStatusBadgeStyle(state.refundContext.status)}
            >
              {refundStatusLabel(state.refundContext.status)}
            </span>
          )
        }
        description="Onlayn buyurtma tafsilotlari va boshqaruv amallari."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate('/online-shop/orders') },
          { label: 'Buyurtmalar', onClick: handleBack },
          { label: `#${state.order.documentNumber}` },
        ]}
        icon={
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M3 10h18" />
          </svg>
        }
        action={<BackButton onClick={handleBack} />}
      />

      {state.showRefundActions ? (
        <div className="flex justify-end pt-3">
          <OnlineOrderDetailsRefundActions
            panelStyle={onlineOrdersPanelStyle}
            isLoading={state.refundActionLoading || state.statusUpdating}
            actions={state.refundActions}
            onAction={(targetStatus) => {
              void state.processRefundAction(targetStatus);
            }}
          />
        </div>
      ) : null}

      {state.showOrderStatusActions ? (
        <div className="flex justify-end pt-3">
          <OnlineOrderDetailsStatusActions
            panelStyle={onlineOrdersPanelStyle}
            isLoading={state.statusUpdating}
            onDeliver={() => setConfirmAction('deliver')}
            onCancel={() => setConfirmAction('cancel')}
          />
        </div>
      ) : null}

      {state.fromRefunds ? (
        <div className="space-y-2">
          <Typography variant="label" tone="title">
            Qaytarish sababi
          </Typography>
          <div className="rounded-xl border px-4 py-3" style={onlineOrdersPanelStyle}>
            <Typography variant="label" tone="title">
              {state.refundContext?.reason?.trim() || '-'}
            </Typography>
          </div>
        </div>
      ) : null}

      <OnlineOrderDetailsSections
        order={state.order}
        firstContainerNote={state.refundContext?.reason}
      />

      <OnlineOrderDetailsLinesTable
        order={state.order}
        isCreateMode={state.isCreateMode}
        editableItems={state.editableItems}
        panelStyle={onlineOrdersPanelStyle}
        onAddEditableRow={state.addEditableRow}
        onRemoveEditableRow={state.removeEditableRow}
        onUpdateEditableRow={state.updateEditableRow}
      />

      <OnlineOrderDetailsPayment order={state.order} />

      <ArchiveConfirmModal
        isOpen={confirmAction !== null}
        isLoading={state.statusUpdating}
        title={confirmMeta.title}
        message={confirmMeta.message}
        confirmLabel={confirmMeta.isDeliverAction ? 'Yetkazildi' : 'Bekor qilish'}
        loadingLabel={confirmMeta.isDeliverAction ? "Saqlanmoqda..." : "Bekor qilinmoqda..."}
        cancelLabel="Bekor"
        onClose={() => setConfirmAction(null)}
        onConfirm={async () => {
          if (!confirmAction) return;
          const success =
            confirmAction === 'deliver'
              ? await state.updateOrderStatus('yetkazildi')
              : await state.cancelOrder();
          if (success) setConfirmAction(null);
        }}
      />
    </section>
  );
}
