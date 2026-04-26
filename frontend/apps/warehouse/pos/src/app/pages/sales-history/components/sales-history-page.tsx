import { useNavigate } from 'react-router-dom';
import {
  Global403State,
  Global404State,
  Global500State,
  GlobalErrorState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useSalesHistoryPage } from '../hooks/use-sales-history-page';
import { SalesHistoryFilters } from './sales-history-filters';
import { SalesHistoryTable } from './sales-history-table';

export function SalesHistoryPage() {
  const navigate = useNavigate();
  const toast = useToast();

  const {
    statusFilter,
    setStatusFilter,
    sellerQuery,
    setSellerQuery,
    customerQuery,
    setCustomerQuery,
    dateQuery,
    setDateQuery,
    loading,
    error,
    filteredRows,
    resetFilters,
    reload,
  } = useSalesHistoryPage();

  const handleRetry = async () => {
    const ok = await reload();
    if (ok) toast.success("Savdo tarixi qayta yuklandi");
    else toast.error(error ?? 'Savdo tarixi yuklanmadi');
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
          { label: 'Savdolar', onClick: () => navigate('/pos/sales-history') },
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
            onClick={() => navigate('/pos/sales-window')}
          />
        }
      />

      <SalesHistoryFilters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sellerQuery={sellerQuery}
        setSellerQuery={setSellerQuery}
        customerQuery={customerQuery}
        setCustomerQuery={setCustomerQuery}
        dateQuery={dateQuery}
        setDateQuery={setDateQuery}
        onReset={resetFilters}
      />

      <SalesHistoryTable rows={filteredRows} loading={loading} />
    </section>
  );
}
