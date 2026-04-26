import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CategoriesTable } from './categories-table';
import { CategoriesCreateModal } from './components/categories-create-modal';
import { CategoriesDeleteModals } from './components/categories-delete-modals';
import { CategoriesDetailsModal } from './components/categories-details-modal';
import { CategoriesEditModal } from './components/categories-edit-modal';
import { CategoriesFilters } from './components/categories-filters';
import { useCategoriesPageActions } from './hooks/use-categories-page-actions';
import { useCategoriesPageData } from './hooks/use-categories-page-data';

const inputStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-background)',
  color: 'var(--color-title)',
} as const;

export function CategoriesPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const data = useCategoriesPageData({ searchParams, setSearchParams });
  const actions = useCategoriesPageActions({
    toast,
    rows: data.rows,
    selectedCategory: data.selectedCategory,
    setSelectedCategory: data.setSelectedCategory,
    reload: data.load,
  });

  if (data.isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (data.loadError) {
    if (data.loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={data.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={data.loadError.message}
        onRetry={data.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Bo'limlar"
        description="Bo'limlar va sub bo'limlarni boshqaring."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: "Bo'limlar" },
        ]}
        action={
          <IconOutlineButton
            label="Yangi bo'lim"
            size="sm"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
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
            onClick={() => actions.setIsCreateOpen(true)}
          />
        }
      />

      <CategoriesFilters
        query={data.query}
        onQueryChange={data.setQuery}
        itemTypeFilter={data.itemTypeFilter}
        onItemTypeChange={data.setItemTypeFilter}
        onReset={() => {
          data.setQuery('');
          data.setItemTypeFilter('all');
        }}
      />

      <CategoriesTable
        rows={data.filteredRows}
        isLoading={false}
        onRowOpen={data.setSelectedCategory}
        onEdit={actions.openEditModal}
        onToggleHomeVisible={(row) => {
          void actions.toggleHomeVisible(row);
        }}
        togglingHomeVisibleIds={actions.togglingHomeVisibleIds}
        onDelete={(row) => {
          void actions.checkDelete(row);
        }}
        currentPage={data.currentPage}
        onPageChange={data.setCurrentPage}
      />

      <CategoriesCreateModal
        isOpen={actions.isCreateOpen}
        onClose={() => actions.setIsCreateOpen(false)}
        form={actions.form}
        mainNameError={actions.createMainNameError}
        setForm={(next) => {
          actions.setCreateMainNameError('');
          actions.setForm(next);
        }}
        onSave={() => {
          void actions.saveCreate();
        }}
        inputStyle={inputStyle}
      />

      <CategoriesEditModal
        isOpen={actions.editTarget !== null}
        editTarget={actions.editTarget}
        mainNameError={actions.editMainNameError}
        editForm={actions.editForm}
        setEditForm={(next) => {
          actions.setEditMainNameError('');
          actions.setEditForm(next);
        }}
        isSavingEdit={actions.isSavingEdit}
        onClose={actions.closeEditModal}
        onSave={() => {
          void actions.saveEdit();
        }}
        inputStyle={inputStyle}
      />

      <CategoriesDeleteModals
        deleteTarget={actions.deleteTarget}
        isDeleting={actions.isDeleting}
        onCloseDelete={() => actions.setDeleteTarget(null)}
        onConfirmDelete={() => {
          void actions.confirmDelete();
        }}
        deleteBlockedReason={actions.deleteBlockedReason}
        onCloseBlocked={() => actions.setDeleteBlockedReason(null)}
      />

      <CategoriesDetailsModal
        selectedCategory={data.selectedCategory}
        onClose={() => data.setSelectedCategory(null)}
        onEdit={(row) => {
          data.setSelectedCategory(null);
          actions.openEditModal(row);
        }}
        onDelete={(row) => {
          data.setSelectedCategory(null);
          void actions.checkDelete(row);
        }}
      />
    </section>
  );
}
