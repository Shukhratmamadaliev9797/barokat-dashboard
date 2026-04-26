import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  BackButton,
  Global403State,
  Global404State,
  Global500State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  SectionContainer,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import { useCustomerReturnsDetailsPage } from '../hooks/use-customer-returns-details-page';
import {
  formatDateTime,
  resolveSellerName,
  statusLabel,
} from '../utils/customer-returns-details.utils';
import {
  CustomerInfoCard,
  PaymentSummaryCards,
} from './customer-returns-details-cards';
import { CustomerReturnsProductsTable } from './customer-returns-products-table';
import { PANEL_STRONG_STYLE, PANEL_STYLE } from './customer-returns-details.styles';

export function CustomerReturnsDetailsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const params = useParams<{ id: string }>();
  const saleId = useMemo(() => Number(params.id ?? 0), [params.id]);
  const {
    loading,
    error,
    data,
    returnedTotal,
    returnedProductRows,
    remainingProductRows,
    remainingTotal,
    isPartialReturn,
    reload,
  } = useCustomerReturnsDetailsPage(saleId);

  const handleRetry = async () => {
    const ok = await reload();
    if (ok) toast.success("Qaytarish detali qayta yuklandi");
    else toast.error(error ?? 'Qaytarish detali yuklanmadi');
  };
  const noteText = data?.notes?.trim() || '-';

  if (loading) {
    return (
      <section className="space-y-4">
        <GlobalLoadingState
          title="Qaytarish detali yuklanmoqda"
          description="Qaytarilgan savdo hujjati tafsilotlari tayyorlanmoqda..."
          rows={3}
        />
      </section>
    );
  }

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
        title="Haridordan tovar qaytarish detali"
        description="Qaytarilgan savdo bo'yicha batafsil ma'lumotlarni ko'ring."
        breadcrumbItems={[
          { label: 'Qaytarishlar', onClick: () => navigate('/pos/customer-returns') },
          { label: 'Haridordan tovar qaytarish detali' },
        ]}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-6.36-2.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 12a9 9 0 0 1 9-9 9 9 0 0 1 6.36 2.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 8v4h4M21 16v-4h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        }
        action={<BackButton label="Ortga" size="sm" onClick={() => navigate('/pos/customer-returns')} />}
      />

      {data ? (
        <>
          <SectionContainer label="Savdo ma'lumoti">
            <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${data.currency === 'USD' ? 6 : 5}, minmax(0, 1fr))` }}>
              <CustomerInfoCard
                label="Savdo ID"
                value={data.documentNumber || `SAL-${data.id}`}
                panelStyle={PANEL_STYLE}
              />
              <CustomerInfoCard
                label="Holati"
                value={statusLabel(data.status)}
                panelStyle={PANEL_STYLE}
              />
              <CustomerInfoCard
                label="Sotilgan sana"
                value={formatDateTime(data.createdAt)}
                panelStyle={PANEL_STYLE}
              />
              <CustomerInfoCard
                label="Sotuvchi"
                value={resolveSellerName(data)}
                panelStyle={PANEL_STYLE}
              />
              <CustomerInfoCard
                label="Valyuta"
                value={data.currency}
                panelStyle={PANEL_STYLE}
              />
              {data.currency === 'USD' ? (
                <CustomerInfoCard
                  label="Valyuta kursi"
                  value={String(data.exchangeRate)}
                  panelStyle={PANEL_STYLE}
                />
              ) : null}
            </div>
          </SectionContainer>

          <CustomerReturnsProductsTable
            title="Qaytarilgan mahsulotlar ro'yxati"
            rows={returnedProductRows}
            currency={data.currency}
            emptyLabel="Qaytarilgan mahsulotlar topilmadi"
          />

          {isPartialReturn ? (
            <CustomerReturnsProductsTable
              title="Qaytarilmagan mahsulotlar ro'yxati"
              rows={remainingProductRows}
              currency={data.currency}
              emptyLabel="Qaytarilmagan mahsulotlar topilmadi"
            />
          ) : null}

          <SectionContainer label="To'lov ma'lumotlari">
            <PaymentSummaryCards
              returnedTotal={returnedTotal}
              paidTotal={Number(data.paidTotal ?? 0)}
              remainingTotal={remainingTotal}
              debtTotal={Number(data.debtTotal ?? 0)}
              currency={data.currency}
              isPartialReturn={isPartialReturn}
              returnedLabel="Qaytarilgan summa"
              paidLabel="To'langan summa"
              remainingLabel="Qolgan summa"
              debtLabel="Qolgan qarz"
            />
          </SectionContainer>

          <SectionContainer label="Izoh">
            <div className="rounded-2xl border p-4 md:p-5 text-sm" style={PANEL_STRONG_STYLE}>
              <Typography as="p" variant="label" tone="title">
                {noteText}
              </Typography>
            </div>
          </SectionContainer>
        </>
      ) : null}
    </section>
  );
}
