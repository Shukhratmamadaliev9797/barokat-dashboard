import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { useHasPermission } from '@frontend-nx2/store';
import { InventoryFilters } from './components/inventory-filters';
import { InventoryTable } from './components/inventory-table';
import { InventoryPageModals } from './components/inventory-page-modals';
import { useInventoryPageController } from './hooks/use-inventory-page-controller';

export function InventoryPage() {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const controller = useInventoryPageController({ t, toast });
  const canViewInventoryList = useHasPermission('GET', '/book-variants');
  const canViewInventoryDetail =
    useHasPermission('GET', '/book-variants/:id') &&
    useHasPermission('GET', '/books/:id');
  const canCreateInventory = useHasPermission('POST', '/book-variants');
  const canEditInventory = useHasPermission('PATCH', '/book-variants/:id');
  const canHardDeleteInventory =
    useHasPermission('GET', '/book-variants/:id/hard-delete-check') &&
    useHasPermission('DELETE', '/book-variants/:id/hard-delete');
  const canOpenAktSverka = useHasPermission('GET', '/reports/product-akt-sverka');
  const noCreateReason = "Sizda 'Yangi Kitob va Tovar qo'shish' ruxsati yo'q";
  const noViewReason = "Sizda 'Kitoblar va Tovarlar ro'yxatini ko'rish' ruxsati yo'q";
  const noEditReason = "Sizda 'Kitoblar va Tovarlarni tahrirlash' ruxsati yo'q";
  const noAddVariantReason =
    "Sizda 'Yangi Kitob va Tovar qo'shish (variant qo'shish bilan birga)' ruxsati yo'q";
  const noHardDeleteReason =
    "Sizda 'Kitoblar va Tovarlarni hard delete qilish' ruxsati yo'q";
  const noAktSverkaReason =
    "Sizda 'Mahsulot akt-sverkasi tafsilotini ko'rish' ruxsati yo'q";
  const noToggleHideReason =
    "Sizda 'Web/Ilovadan yashirishni yoqish/o'chirish' ruxsati yo'q";
  const [currentPage, setCurrentPage] = useState(() => {
    const value = Number(searchParams.get('page'));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });

  const totalPages = Math.max(1, Math.ceil(controller.filteredRows.length / 12));
  useEffect(() => {
    setCurrentPage(1);
  }, [
    controller.query,
    controller.categoryFilter,
    controller.publisherFilter,
    controller.authorFilter,
    controller.filteredRows.length,
  ]);
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);
  useEffect(() => {
    const currentInUrl = searchParams.get('page');
    const desired = currentPage > 1 ? String(currentPage) : null;
    if ((currentInUrl ?? null) === desired) return;
    const next = new URLSearchParams(searchParams);
    if (desired) next.set('page', desired);
    else next.delete('page');
    setSearchParams(next, { replace: true });
  }, [currentPage, searchParams, setSearchParams]);

  if (controller.isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (controller.loadError) {
    if (controller.loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={controller.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={controller.loadError.message}
        onRetry={controller.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title={controller.labels.pageTitle}
        description="Ombordagi kitoblar ro'yxatini qidiring, tahrirlang va boshqaring."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: controller.labels.pageTitle },
        ]}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path d="M4 6.5C4 5.12 5.12 4 6.5 4H20v16H6.5A2.5 2.5 0 0 1 4 17.5v-11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        }
        action={
          canCreateInventory ? (
            <IconOutlineButton
              label={controller.labels.addBookLabel}
              size="sm"
              iconColor="var(--color-cyan-accent)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M4 6.5C4 5.12 5.12 4 6.5 4H20v16H6.5A2.5 2.5 0 0 1 4 17.5v-11Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 8h8M8 12h8M8 16h5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              onClick={() => navigate('/main-warehouse/inventory/add-book')}
            />
          ) : (
            <span className="inline-flex" title={noCreateReason}>
              <IconOutlineButton
                label={controller.labels.addBookLabel}
                size="sm"
                disabled
                iconColor="var(--color-cyan-accent)"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path
                      d="M4 6.5C4 5.12 5.12 4 6.5 4H20v16H6.5A2.5 2.5 0 0 1 4 17.5v-11Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 8h8M8 12h8M8 16h5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                onClick={() => undefined}
              />
            </span>
          )
        }
      />

      <InventoryFilters
        query={controller.query}
        categoryFilter={controller.categoryFilter}
        publisherFilter={controller.publisherFilter}
        authorFilter={controller.authorFilter}
        categories={controller.categories}
        publishers={controller.publishers}
        authors={controller.authors}
        searchPlaceholder={controller.labels.searchPlaceholder}
        onQueryChange={controller.setQuery}
        onCategoryChange={controller.setCategoryFilter}
        onPublisherChange={controller.setPublisherFilter}
        onAuthorChange={controller.setAuthorFilter}
        onReset={controller.resetFilters}
      />

      <InventoryTable
        rows={controller.filteredRows}
        isLoading={false}
        loadingLabel={t('common.loading')}
        emptyLabel={t('app.inventory.empty')}
        editLabel={t('app.inventory.editAction')}
        addVariantLabel="Yangi variant qo'shish"
        hardDeleteLabel="O'chirish"
        aktSverkaLabel="Akt-sverka"
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        canViewTable={canViewInventoryList}
        noViewReason={noViewReason}
        canOpenRow={canViewInventoryDetail}
        canEdit={canEditInventory}
        canAddVariant={canCreateInventory}
        canHardDelete={canHardDeleteInventory}
        canOpenAktSverka={canOpenAktSverka}
        canToggleHideFromWebApp={canEditInventory}
        noEditReason={noEditReason}
        noAddVariantReason={noAddVariantReason}
        noHardDeleteReason={noHardDeleteReason}
        noAktSverkaReason={noAktSverkaReason}
        noToggleHideReason={noToggleHideReason}
        onRowOpen={(id) =>
          navigate(`/main-warehouse/inventory/${id}`, {
            state: { backTo: `${location.pathname}${location.search}` },
          })
        }
        onEdit={(id) => canEditInventory && navigate(`/main-warehouse/inventory/${id}/edit`)}
        onAddVariant={(id) =>
          canCreateInventory && navigate(`/main-warehouse/inventory/${id}/add-variant`)
        }
        onOpenAktSverka={(id) => canOpenAktSverka && navigate(`/main-warehouse/product-akt-sverka/${id}`)}
        onHardDelete={(id) => canHardDeleteInventory && void controller.requestHardDelete(id)}
        onToggleHideFromWebApp={(id, checked) =>
          canEditInventory && void controller.toggleHideFromWebApp(id, checked)
        }
      />

      <InventoryPageModals
        t={t}
        hardDeleteTargetId={controller.hardDeleteTargetId}
        setHardDeleteTargetId={controller.setHardDeleteTargetId}
        isHardDeleting={controller.isHardDeleting}
        onConfirmHardDelete={controller.confirmHardDelete}
        hardDeleteBlockedReasons={controller.hardDeleteBlockedReasons}
        setHardDeleteBlockedReasons={controller.setHardDeleteBlockedReasons}
      />
    </section>
  );
}
