import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import type { OnlineRefundRow } from './types/online-refunds.types';
import { useLocation, useNavigate } from 'react-router-dom';
import { OnlineRefundsFilters } from './components/online-refunds-filters';
import { OnlineRefundsTable } from './components/online-refunds-table';
import { OnlineRefundsTabs } from './components/online-refunds-tabs';
import { useOnlineRefundsPage } from './hooks/use-online-refunds-page';
import {
  onlineOrdersPanelStrongStyle,
  onlineOrdersPanelStyle,
} from '../online-orders/styles/online-orders.styles';
import type { RefundStatus } from './types/online-refunds.types';

export function OnlineRefundsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const refundsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/refunds'
    : '/online-shop/refunds';
  const toast = useToast();
  const state = useOnlineRefundsPage();
  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (state.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(state.loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={state.retryLoad} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={state.loadError}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  const statusActionText = (status: RefundStatus) => {
    if (status === 'approved') return "Tasdiqlash";
    if (status === 'received') return "Mahsulot qaytarib olindi";
    if (status === 'paid') return "To'landi";
    if (status === 'cancelled') return "Bekor qilindi";
    return "Yangilash";
  };

  const handleStatusChange = async (
    row: OnlineRefundRow,
    nextStatus: RefundStatus,
  ) => {
    const label = statusActionText(nextStatus);
    try {
      await toast.promise(
        (async () => {
          const ok = await state.processRefund(row, nextStatus);
          if (!ok) throw new Error('status_update_failed');
        })(),
        {
          loading: `${label}...`,
          success: `${label}.`,
          error: `${label} amalga oshmadi.`,
        },
      );
    } catch {
      // toast.promise handles messaging
    }
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Qaytarish so'rovlari"
        description="Qaytarish so'rovlarini tekshiring va tasdiqlash yoki rad etish amallarini bajaring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(refundsPath) },
          { label: "Qaytarish so'rovlari" },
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
            <path d="M3 7h11a7 7 0 1 1 0 14h-2" />
            <path d="M7 3 3 7l4 4" />
          </svg>
        }
      />

      <OnlineRefundsFilters
        search={state.search}
        region={state.region}
        district={state.district}
        regionOptions={state.regionOptions}
        districtOptions={state.districtOptions}
        onSearchChange={state.setSearch}
        onRegionChange={state.updateRegion}
        onDistrictChange={state.setDistrict}
        onReset={() => {
          state.setSearch('');
          state.updateRegion('');
          state.setDistrict('');
        }}
      />

      <OnlineRefundsTabs
        activeTab={state.activeTab}
        panelStyle={onlineOrdersPanelStyle}
        panelStrongStyle={onlineOrdersPanelStrongStyle}
        onChange={state.setActiveTab}
      />

      <OnlineRefundsTable
        rows={state.rows}
        loadingId={state.actionLoadingId}
        onStatusChange={(row, status) => void handleStatusChange(row, status)}
        onRowClick={(row) =>
          navigate(
            `/online-shop/refunds/${row.refundId}/orders/${row.orderId}`,
          )
        }
      />
    </section>
  );
}
