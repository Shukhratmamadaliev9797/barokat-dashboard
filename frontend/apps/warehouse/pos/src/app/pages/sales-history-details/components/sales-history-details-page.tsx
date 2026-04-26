import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  BackButton,
  ArchiveConfirmModal,
  ContainerCard,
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
import { ReceiptPrintModal } from '../../sales-window/components/receipt-print-modal';
import { useSalesHistoryDetailsPage } from '../hooks/use-sales-history-details-page';
import {
  HeaderIcon,
} from './sales-history-details-action-icons';
import { SalesHistoryDetailsActions } from './sales-history-details-actions';
import { SalesHistoryDetailsProductsSection } from './sales-history-details-products-section';
import {
  PartyInfoSection,
  PaymentInfoSection,
  SalesInfoSection,
} from './sales-history-details-sections';

export function SalesHistoryDetailsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { t } = useTranslation();
  const params = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const [isReturnConfirmOpen, setIsReturnConfirmOpen] = useState(false);
  const hasAutoOpenedReceiptRef = useRef(false);
  const saleId = useMemo(() => Number(params.id ?? 0), [params.id]);
  const {
    loading,
    error,
    data,
    partyName,
    partyPhone,
    hasPartyInfo,
    sellerName,
    isReceiptOpen,
    setIsReceiptOpen,
    receiptLines,
    receiptGrandTotal,
    receiptCurrency,
    receiptCreatedAt,
    openReceipt,
    reload,
    returnedProductRows,
    remainingProductRows,
    isReturnView,
    isPartialReturn,
  } = useSalesHistoryDetailsPage(saleId);

  useEffect(() => {
    if (searchParams.get('openReceipt') !== '1') return;
    if (!data || loading) return;
    if (hasAutoOpenedReceiptRef.current) return;
    hasAutoOpenedReceiptRef.current = true;
    openReceipt();
  }, [data, loading, openReceipt, searchParams]);

  const handleRetry = async () => {
    const ok = await reload();
    if (ok) toast.success("Savdo detali qayta yuklandi");
    else toast.error(error ?? 'Savdo detali yuklanmadi');
  };

  if (loading) {
    return (
      <section className="space-y-4">
        <GlobalLoadingState
          title="Savdo ma'lumotlari yuklanmoqda"
          description="Savdo hujjati tafsilotlari tayyorlanmoqda..."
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
        title="Savdo ma'lumotlari"
        description="Savdo hujjati bo'yicha to'liq ma'lumotlarni ko'ring."
        breadcrumbItems={[
          { label: 'Savdolar', onClick: () => navigate('/pos/sales-history') },
          { label: "Savdo ma'lumotlari" },
        ]}
        icon={<HeaderIcon />}
        action={
          <BackButton
            label="Ortga"
            size="sm"
            onClick={() => navigate('/pos/sales-history')}
          />
        }
      />
      <SalesHistoryDetailsActions
        hasData={Boolean(data)}
        onOpenReceipt={openReceipt}
        onReturn={() => {
          if (!data) return;
          setIsReturnConfirmOpen(true);
        }}
      />

      {data ? (
        <>
          <SalesInfoSection data={data} />
          {hasPartyInfo ? (
            <PartyInfoSection
              partyName={partyName}
              partyPhone={partyPhone}
              partyType={data.partyType}
            />
          ) : null}
          <SalesHistoryDetailsProductsSection
            currency={data.currency}
            lines={data.lines}
            isReturnView={isReturnView}
            isPartialReturn={Boolean(isPartialReturn)}
            returnedProductRows={returnedProductRows}
            remainingProductRows={remainingProductRows}
          />
          <PaymentInfoSection data={data} />
          <SectionContainer label="Izoh">
            <ContainerCard className="p-4 md:p-5">
              <div className="text-sm">
                <Typography as="p" variant="label" tone="title">
                  {data.notes?.trim() ||
                    t('app.common.notSpecified', { defaultValue: '-' })}
                </Typography>
              </div>
            </ContainerCard>
          </SectionContainer>
        </>
      ) : null}

      <ReceiptPrintModal
        isOpen={isReceiptOpen}
        title="Savdo cheki"
        storeName="Barakot Book"
        footerText="Xaridingiz uchun rahmat!"
        showQr={true}
        showSeller={true}
        showParty={true}
        sellerName={sellerName ?? '-'}
        partyName={partyName !== '-' ? partyName : null}
        documentNumber={data?.documentNumber ?? null}
        currency={receiptCurrency}
        createdAtIso={receiptCreatedAt}
        lines={receiptLines}
        grandTotal={receiptGrandTotal}
        onClose={() => setIsReceiptOpen(false)}
      />
      <ArchiveConfirmModal
        isOpen={isReturnConfirmOpen}
        status="warning"
        title="Qaytarishni boshlash"
        message="Ushbu savdoni qaytarish rejimida ochishni tasdiqlaysizmi?"
        confirmLabel="Tasdiqlash"
        cancelLabel="Bekor qilish"
        loadingLabel="Yuklanmoqda..."
        onClose={() => setIsReturnConfirmOpen(false)}
        onConfirm={() => {
          if (!data) return;
          setIsReturnConfirmOpen(false);
          navigate(`/pos/sales-window?returnSaleId=${data.id}`);
        }}
      />
    </section>
  );
}
