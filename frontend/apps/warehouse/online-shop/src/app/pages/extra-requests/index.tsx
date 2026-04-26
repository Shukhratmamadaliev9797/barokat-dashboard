import { useMemo, useState } from 'react';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
} from '@frontend-nx2/ui';
import { useLocation, useNavigate } from 'react-router-dom';
import { useExtraRequestsPage } from './hooks/use-extra-requests-page';
import {
  ExtraRequestsDetailsModal,
  ExtraRequestsFilters,
  ExtraRequestsTable,
} from './components';
import { panelStrongStyle } from './utils';

export function ExtraRequestsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = useExtraRequestsPage();
  const [activeId, setActiveId] = useState<number | null>(null);
  const extraRequestsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/extra-requests'
    : '/online-shop/extra-requests';

  const selected = useMemo(
    () => (activeId ? state.findById(activeId) : null),
    [activeId, state],
  );

  const openDetails = async (id: number) => {
    setActiveId(id);
    await state.markAsRead(id);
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
        title="Qo'shimcha so'rovlar"
        description="Mijozlardan kelgan qo'shimcha so'rovlarni ko'rib chiqing va holatini boshqaring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(extraRequestsPath) },
          { label: "Qo'shimcha so'rovlar" },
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
            <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
            <path d="M12 8v4" />
            <path d="M12 15h.01" />
          </svg>
        }
      />

      <ExtraRequestsFilters
        query={state.query}
        status={state.status}
        onQueryChange={state.setQuery}
        onStatusChange={state.setStatus}
        onReset={() => {
          state.setQuery('');
          state.setStatus('all');
        }}
      />

      <div
        className="overflow-hidden rounded-2xl border"
        style={panelStrongStyle}
      >
        <ExtraRequestsTable rows={state.rows} onOpenDetails={openDetails} />
      </div>

      <ExtraRequestsDetailsModal
        request={selected}
        onClose={() => setActiveId(null)}
      />
    </section>
  );
}
