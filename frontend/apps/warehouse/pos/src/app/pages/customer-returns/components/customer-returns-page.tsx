import { useNavigate } from 'react-router-dom';
import {
  Global403State,
  Global404State,
  Global500State,
  GlobalErrorState,
  GlobalNetworkErrorState,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useCustomerReturnsPage } from '../hooks/use-customer-returns-page';
import { CustomerReturnsFilters } from './customer-returns-filters';
import { CustomerReturnsTable } from './customer-returns-table';

export function CustomerReturnsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const {
    customerQuery,
    setCustomerQuery,
    sellerQuery,
    setSellerQuery,
    dateQuery,
    setDateQuery,
    returnStatus,
    setReturnStatus,
    loading,
    error,
    filteredRows,
    rowIndexMap,
    resetFilters,
    reload,
  } = useCustomerReturnsPage();

  const handleRetry = async () => {
    const ok = await reload();
    if (ok) toast.success("Qaytarishlar ro'yxati qayta yuklandi");
    else toast.error(error ?? "Qaytarishlar ro'yxati yuklanmadi");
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
        title="Haridordan tovar qaytarish"
        description="Xaridorlardan qaytgan savdo hujjatlarini ko'ring."
        breadcrumbItems={[
          { label: 'Qaytarishlar', onClick: () => navigate('/pos/customer-returns') },
          { label: 'Haridordan tovar qaytarish' },
        ]}
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-6.36-2.64"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 12a9 9 0 0 1 9-9 9 9 0 0 1 6.36 2.64"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 8v4h4M21 16v-4h-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
      />

      <CustomerReturnsFilters
        customerQuery={customerQuery}
        setCustomerQuery={setCustomerQuery}
        sellerQuery={sellerQuery}
        setSellerQuery={setSellerQuery}
        dateQuery={dateQuery}
        setDateQuery={setDateQuery}
        returnStatus={returnStatus}
        setReturnStatus={setReturnStatus}
        onReset={resetFilters}
      />

      <CustomerReturnsTable
        rows={filteredRows}
        rowIndexMap={rowIndexMap}
        loading={loading}
      />
    </section>
  );
}
