import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Global403State,
  Global404State,
  Global500State,
  GlobalErrorState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  InfoListTable,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useSalesHistoryPage } from '../hooks';
import { createSalesHistoryColumns } from './sales-history-columns';
import { SalesHistoryFilters } from './sales-history-filters';

export function SalesHistoryPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { error, filteredRows, loading, query, reload, rowIndexMap, setQuery, setStatus, status } =
    useSalesHistoryPage();

  const panelStrongStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
    color: 'var(--color-title)',
  } as const;
  const panelStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;

  const columns = useMemo(() => createSalesHistoryColumns(rowIndexMap), [rowIndexMap]);

  const handleRetry = async () => {
    try {
      await reload();
      toast.success("Savdo tarixi qayta yuklandi");
    } catch {
      toast.error(error ?? 'Savdo tarixi yuklanmadi');
    }
  };


  if (error) {
    const normalized = error.toLowerCase();
    const is404 = normalized.includes('404');
    const is403 = normalized.includes('403');
    const is500 = normalized.includes('500');
    const isNetwork =
      normalized.includes('failed to fetch') ||
      normalized.includes('network') ||
      normalized.includes('err_connection_refused');

    return (
      <section className="space-y-4">
        {is404 ? (
          <Global404State onRetry={handleRetry} retryLabel="Qayta urinish" />
        ) : is403 ? (
          <Global403State onRetry={handleRetry} retryLabel="Qayta urinish" />
        ) : is500 ? (
          <Global500State onRetry={handleRetry} retryLabel="Qayta urinish" />
        ) : isNetwork ? (
          <GlobalNetworkErrorState
            onRetry={handleRetry}
            retryLabel="Qayta urinish"
          />
        ) : (
          <GlobalErrorState description={error} onRetry={handleRetry} />
        )}
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Savdolar tarixi"
        description="Savdo hujjatlari tarixini ko'ring va kerakli amallarni bajaring."
        breadcrumbItems={[
          { label: 'Savdolar', onClick: () => navigate('/branch/pos/sales-history') },
          { label: 'Savdolar tarixi' },
        ]}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M8 7h8M8 11h8M8 15h5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="4"
              y="3"
              width="16"
              height="18"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        }
        action={
          <IconOutlineButton
            label="Savdo oynasi"
            size="sm"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M4 7h16M7 4v6M17 4v6M6 11h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            onClick={() => navigate('/branch/pos/sales-window')}
          />
        }
      />

      <SalesHistoryFilters
        panelStrongStyle={panelStrongStyle}
        panelStyle={panelStyle}
        query={query}
        setQuery={setQuery}
        status={status}
        setStatus={setStatus}
      />

      <InfoListTable
        columns={columns}
        rows={filteredRows}
        rowKey={(row) => row.id}
        isLoading={loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Savdo topilmadi"
        onRowClick={(row) => navigate(`/branch/pos/sales-history/${row.id}`)}
        usePagination
        pageSize={12}
      />
    </section>
  );
}
