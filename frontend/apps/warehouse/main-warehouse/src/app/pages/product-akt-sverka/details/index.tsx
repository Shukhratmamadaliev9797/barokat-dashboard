import { useNavigate, useParams } from 'react-router-dom';
import { BackButton, Button, PageHeader, Typography } from '@frontend-nx2/ui';
import { useProductAktSverkaDetailPage } from './hooks/use-product-akt-sverka-detail-page';
import { ProductAktSverkaFilterSection } from './components/product-akt-sverka-filter-section';
import { ProductAktSverkaReportTable } from './components/product-akt-sverka-report-table';
import { ProductAktSverkaSearchModal } from './components/product-akt-sverka-search-modal';

export function ProductAktSverkaDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const bookVariantId = Number(id ?? 0);
  const controller = useProductAktSverkaDetailPage(bookVariantId);

  if (controller.loadingMeta) {
    return (
      <section>
        <Typography variant="caption" tone="muted">
          Yuklanmoqda...
        </Typography>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Mahsulot akt-sverkasi"
        description="Mahsulot bo'yicha kirim-chiqim harakati va qoldiq hisobi."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          {
            label: 'Mahsulot akt-sverkasi',
            onClick: () => navigate('/main-warehouse/product-akt-sverka'),
          },
          { label: controller.meta?.title ?? `Variant #${bookVariantId}` },
        ]}
        action={
          <div className="flex items-center gap-2">
            <Button
              label="Chop etish"
              size="sm"
              tone="neutralMono"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M7 9V4h10v5M7 14H5a2 2 0 0 1-2-2v-1a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2h-2"
                    stroke="#0ea5e9"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 14h10v6H7z"
                    stroke="#22c55e"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              onClick={() => window.print()}
              disabled={controller.loadingReport}
            />
            <BackButton onClick={() => navigate('/main-warehouse/product-akt-sverka')} />
          </div>
        }
      />

      <ProductAktSverkaFilterSection
        title={controller.meta?.title ?? '-'}
        kind={controller.meta?.itemType}
        dateFrom={controller.dateFrom}
        dateTo={controller.dateTo}
        onOpenProductSearch={() => controller.setIsProductSearchOpen(true)}
        onDateFromChange={controller.setDateFrom}
        onDateToChange={controller.setDateTo}
      />

      <div className="space-y-3">
        <div className="space-y-1 text-center">
          <Typography variant="h4" tone="white">
            Akt sverka o'zaro hisob kitobi
          </Typography>
          <Typography variant="caption" tone="muted">
            {controller.meta?.title ?? `Variant #${bookVariantId}`}
          </Typography>
        </div>

        <ProductAktSverkaReportTable
          loading={controller.loadingReport}
          rows={controller.rows}
          saldoDateLabel={controller.saldoDateLabel}
          openingBalance={controller.report?.openingBalance ?? 0}
          periodIn={controller.report?.periodIn ?? 0}
          periodOut={controller.report?.periodOut ?? 0}
          closingBalance={controller.report?.closingBalance ?? 0}
        />
      </div>

      <ProductAktSverkaSearchModal
        open={controller.isProductSearchOpen}
        query={controller.productSearchQuery}
        mode={controller.productSearchMode}
        status={controller.productSearchStatus}
        items={controller.productOptions}
        onQueryChange={controller.setProductSearchQuery}
        onModeChange={controller.setProductSearchMode}
        onClose={() => controller.setIsProductSearchOpen(false)}
        onSelect={(selectedId) => {
          controller.setIsProductSearchOpen(false);
          if (selectedId === bookVariantId) return;
          navigate(`/main-warehouse/product-akt-sverka/${selectedId}`);
        }}
      />
    </section>
  );
}
