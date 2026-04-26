import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { IconOutlineButton, PageHeader, useToast } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { ProductsFilters } from './components/products-filters';
import { ProductsHardDeleteModals } from './components/products-hard-delete-modals';
import { ProductsTable } from './components/products-table';
import { useProductsPageActions } from './hooks/use-products-page-actions';
import { useProductsPageData } from './hooks/use-products-page-data';

export function ProductsPage() {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const data = useProductsPageData({ searchParams, setSearchParams });
  const actions = useProductsPageActions({
    rows: data.rows,
    setRows: data.setRows,
    reload: data.reload,
    toast,
  });

  const pageTitle = "Tovarlar ro'yhati";
  const addProductLabel = "Tovar qo'shish";
  const searchPlaceholder = "Tovar nomi bo'yicha qidirish...";
  const emptyProductsText = "Hozircha tovarlar yo'q";
  const hardDeleteLabel = "O'chirish";
  const hardDeleteMessage =
    "Bu amal qaytarilmaydi. Agar bog'lanishlar bo'lmasa, tovar butunlay o'chiriladi.";

  return (
    <section className="space-y-4">
      <PageHeader
        title={pageTitle}
        description="Ombordagi tovarlar ro'yxatini qidiring, tahrirlang va boshqaring."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: pageTitle },
        ]}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 10h8M8 14h5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={
          <IconOutlineButton
            label={addProductLabel}
            size="sm"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 10h8M8 14h5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            onClick={() => navigate('/main-warehouse/products/create')}
          />
        }
      />

      <ProductsFilters
        query={data.query}
        categoryFilter={data.categoryFilter}
        manufacturedPlaceFilter={data.manufacturedPlaceFilter}
        categories={data.categories}
        manufacturedPlaces={data.manufacturedPlaces}
        searchPlaceholder={searchPlaceholder}
        onQueryChange={data.setQuery}
        onCategoryChange={data.setCategoryFilter}
        onManufacturedPlaceChange={data.setManufacturedPlaceFilter}
        onReset={() => {
          data.setQuery('');
          data.setCategoryFilter('');
          data.setManufacturedPlaceFilter('');
        }}
      />

      <ProductsTable
        rows={data.filteredRows}
        isLoading={data.isLoading}
        loadingLabel={t('common.loading')}
        emptyLabel={emptyProductsText}
        editLabel="Tahrirlash"
        hardDeleteLabel={hardDeleteLabel}
        currentPage={data.currentPage}
        onPageChange={data.setCurrentPage}
        onRowOpen={(id) =>
          navigate(`/main-warehouse/products/${id}`, {
            state: { backTo: `${location.pathname}${location.search}` },
          })
        }
        onEdit={(id) => navigate(`/main-warehouse/products/${id}/edit`)}
        onOpenAktSverka={(id) => navigate(`/main-warehouse/product-akt-sverka/${id}`)}
        onHardDelete={(id) => {
          void actions.openHardDeleteCheck(id);
        }}
        onToggleHideFromWebApp={(id, checked) => {
          void actions.toggleHideFromWebApp(id, checked);
        }}
      />

      <ProductsHardDeleteModals
        isOpenDeleteConfirm={actions.hardDeleteTargetId !== null}
        isHardDeleting={actions.isHardDeleting}
        hardDeleteLabel={hardDeleteLabel}
        hardDeleteMessage={hardDeleteMessage}
        cancelLabel={t('common.cancel')}
        loadingLabel={t('common.loading')}
        onCloseDeleteConfirm={() => actions.setHardDeleteTargetId(null)}
        onConfirmDelete={actions.confirmHardDelete}
        blockedReasons={actions.hardDeleteBlockedReasons}
        shortBlockedReasons={actions.shortHardDeleteBlockedReasons}
        onCloseBlocked={() => actions.setHardDeleteBlockedReasons([])}
      />
    </section>
  );
}
