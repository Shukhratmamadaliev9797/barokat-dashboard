import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@frontend-nx2/ui';
import { ProductAktSverkaFilters } from './components/product-akt-sverka-filters';
import { ProductAktSverkaListTable } from './components/product-akt-sverka-list-table';
import { useProductAktSverkaListPage } from './hooks/use-product-akt-sverka-list-page';

export function ProductAktSverkaPage() {
  const navigate = useNavigate();
  const controller = useProductAktSverkaListPage();

  return (
    <section className="space-y-4">
      <PageHeader
        title="Mahsulot akt-sverkasi"
        description="Mahsulotlar bo'yicha akt-sverka ro'yxati va qoldiqlarini ko'ring."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          {
            label: 'Mahsulot akt-sverkasi',
            onClick: () => navigate('/main-warehouse/product-akt-sverka'),
          },
        ]}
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
      />

      <ProductAktSverkaFilters
        query={controller.query}
        onQueryChange={controller.setQuery}
        kindFilter={controller.kindFilter}
        onKindFilterChange={controller.setKindFilter}
      />

      <ProductAktSverkaListTable
        rows={controller.rows}
        loading={controller.loading}
        onOpenRow={(id) => navigate(`/main-warehouse/product-akt-sverka/${id}`)}
      />
    </section>
  );
}
