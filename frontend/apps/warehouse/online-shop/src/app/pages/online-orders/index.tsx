import { useLocation, useNavigate } from 'react-router-dom';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { OnlineOrdersFilters } from './components/online-orders-filters';
import {
  onlineOrdersPanelStrongStyle,
  onlineOrdersPanelStyle,
} from './styles/online-orders.styles';
import { OnlineOrdersTable } from './components/online-orders-table';
import { OnlineOrdersTabs } from './components/online-orders-tabs';
import { useOnlineOrdersPage } from './hooks/use-online-orders-page';
import type { OnlineOrderRow } from './types/online-orders.types';
import {
  archiveOnlineOrderById,
  cancelOnlineOrderById,
} from './services/online-orders.api';

export function OnlineOrdersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const state = useOnlineOrdersPage();
  const ordersPath = location.pathname.startsWith('/main-warehouse/buyurtmalar')
    ? '/main-warehouse/buyurtmalar'
    : '/online-shop/orders';

  const handleCancel = async (row: OnlineOrderRow) => {
    if ((row.statusCode ?? 'created') !== 'paid') {
      toast.warning("Bu amal faqat to'langan buyurtmalar uchun mavjud.");
      return;
    }
    try {
      await toast.promise(
        (async () => {
          await cancelOnlineOrderById(row.id);
          await state.reload();
        })(),
        {
          loading: 'Buyurtma bekor qilinmoqda...',
          success: "Buyurtma bekor qilindi.",
          error: "Buyurtmani bekor qilib bo'lmadi.",
        },
      );
    } catch {
      // toast.promise handles messaging
    }
  };

  const handleArchive = async (row: OnlineOrderRow) => {
    try {
      await toast.promise(
        (async () => {
          await archiveOnlineOrderById(row.id);
          await state.reload();
        })(),
        {
          loading: 'Buyurtma arxivlanmoqda...',
          success: 'Buyurtma arxivlandi.',
          error: "Buyurtmani arxivlab bo'lmadi.",
        },
      );
    } catch {
      // toast.promise handles messaging
    }
  };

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

  return (
    <section className="space-y-4">
      <PageHeader
        title="Onlayn buyurtmalar"
        description="Buyurtmalar holatini kuzating va kerakli amallarni bajaring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(ordersPath) },
          { label: 'Buyurtmalar' },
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
      />

      <OnlineOrdersFilters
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

      <OnlineOrdersTabs
        activeTab={state.activeTab}
        panelStyle={onlineOrdersPanelStyle}
        onChange={state.setActiveTab}
      />

      <OnlineOrdersTable
        rows={state.filteredRows}
        panelStrongStyle={onlineOrdersPanelStrongStyle}
        onOpen={(id) => navigate(`/online-shop/orders/${id}`)}
        onCancel={handleCancel}
        onArchive={handleArchive}
        actionMode={
          state.activeTab === 'delivered'
            ? 'none'
            : state.activeTab === 'failed' ||
                state.activeTab === 'cancelled' ||
                state.activeTab === 'returned'
              ? 'archive'
              : 'cancel'
        }
      />
    </section>
  );
}
