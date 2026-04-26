import { useNavigate } from 'react-router-dom';
import { PageHeader, Typography } from '@frontend-nx2/ui';
import { ProductTurnoverFilters } from './components/product-turnover-filters';
import { ProductTurnoverTable } from './components/product-turnover-table';
import { useProductTurnoverPage } from './hooks/use-product-turnover-page';

export function ProductTurnoverPage() {
  const navigate = useNavigate();
  const controller = useProductTurnoverPage();

  return (
    <section className="space-y-4">
      <PageHeader
        title="Mahsulotlar aylanmasi"
        description="Mahsulotlar kirim-chiqim aylanmasi bo'yicha hisobot."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Hisobotlar', onClick: () => navigate('/main-warehouse/reports') },
          { label: 'Mahsulotlar aylanmasi' },
        ]}
      />

      <ProductTurnoverFilters
        dateFrom={controller.dateFrom}
        dateTo={controller.dateTo}
        onDateFromChange={controller.setDateFrom}
        onDateToChange={controller.setDateTo}
        priceType={controller.priceType}
        onPriceTypeChange={controller.setPriceType}
        currency={controller.currency}
        onCurrencyChange={controller.setCurrency}
      />

      {controller.error ? (
        <Typography variant="caption" tone="warning">
          {controller.error}
        </Typography>
      ) : null}

      <ProductTurnoverTable
        rows={controller.rows}
        totals={controller.totals}
        loading={controller.loading}
        onOpenRow={(bookVariantId) =>
          navigate(`/main-warehouse/product-akt-sverka/${bookVariantId}`)
        }
      />
    </section>
  );
}
