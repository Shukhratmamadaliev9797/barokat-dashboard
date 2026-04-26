import { Typography } from '@frontend-nx2/ui';
import { useBranchReplenishmentCatalog } from '../hooks/use-branch-replenishment-catalog';
import { useBranchReplenishmentCreateSubmit } from '../hooks/use-branch-replenishment-create-submit';
import { useBranchReplenishmentDraftLines } from '../hooks/use-branch-replenishment-draft-lines';
import { useBranchReplenishmentRequestsList } from '../hooks/use-branch-replenishment-requests-list';
import { useBranchReplenishmentVariantModal } from '../hooks/use-branch-replenishment-variant-modal';
import { useBranchUserContext } from '../hooks/use-branch-user-context';
import { BranchReplenishmentCreateForm } from './branch-replenishment-create-form';
import { BranchReplenishmentRequestsHeader } from './branch-replenishment-requests-header';
import { BranchReplenishmentRequestsListView } from './branch-replenishment-requests-list-view';
import { BranchReplenishmentVariantModal } from './branch-replenishment-variant-modal';

export function BranchReplenishmentRequestsPage() {
  const inputStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;
  const sectionStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
  } as const;

  const { isBranchUser, primaryBranchId, primaryBranchName } = useBranchUserContext();
  const list = useBranchReplenishmentRequestsList(primaryBranchId);
  const draft = useBranchReplenishmentDraftLines();

  const resetCreateForm = () => {
    catalog.setCatalogQuery('');
    catalog.setCatalogItemType('book');
    catalog.setFilterCategoryId('');
    catalog.setFilterAuthorId('');
    catalog.setFilterPublisherId('');
    catalog.setFilterStock('all');
    catalog.setCatalogPage(1);
    catalog.setVariantOptions([]);
    draft.resetDraft();
    modal.closeVariantModal();
  };

  const create = useBranchReplenishmentCreateSubmit({
    primaryBranchId,
    draftLines: draft.draftLines,
    setRequests: list.setRequests,
    onResetCreateForm: resetCreateForm,
    clearFormError: () => draft.setFormError(''),
    setFormError: draft.setFormError,
  });

  const catalog = useBranchReplenishmentCatalog({
    isBranchUser,
    isCreateOpen: create.isCreateOpen,
    onSearchError: draft.setFormError,
  });

  const modal = useBranchReplenishmentVariantModal({
    appendDraftLine: draft.appendDraftLine,
    draftQuantityByVariant: (variantId) =>
      draft.draftLines.find((line) => line.bookVariantId === variantId)?.requestedQuantity ?? 0,
    onAfterConfirm: () => {
      draft.setFormError('');
      catalog.setCatalogQuery('');
      catalog.setVariantOptions([]);
    },
  });

  return (
    <section className="space-y-4">
      <BranchReplenishmentRequestsHeader
        isCreateOpen={create.isCreateOpen}
        isBranchUser={isBranchUser}
        onToggleCreate={create.toggleCreate}
      />

      {create.isCreateOpen && isBranchUser ? (
        <BranchReplenishmentCreateForm
          inputStyle={inputStyle}
          primaryBranchId={primaryBranchId}
          primaryBranchName={primaryBranchName}
          formError={draft.formError}
          submitting={create.submitting}
          draftLines={draft.draftLines}
          catalogItemType={catalog.catalogItemType}
          catalogQuery={catalog.catalogQuery}
          filterCategoryId={catalog.filterCategoryId}
          filterAuthorId={catalog.filterAuthorId}
          filterPublisherId={catalog.filterPublisherId}
          filterStock={catalog.filterStock}
          categoryOptions={catalog.categoryOptions}
          authorOptions={catalog.authorOptions}
          publisherOptions={catalog.publisherOptions}
          isSearching={catalog.isSearching}
          pagedCatalogItems={catalog.pagedCatalogItems}
          catalogPage={catalog.catalogPage}
          catalogTotalPages={catalog.catalogTotalPages}
          setCatalogItemType={catalog.setCatalogItemType}
          setCatalogQuery={catalog.setCatalogQuery}
          setFilterCategoryId={catalog.setFilterCategoryId}
          setFilterAuthorId={catalog.setFilterAuthorId}
          setFilterPublisherId={catalog.setFilterPublisherId}
          setFilterStock={catalog.setFilterStock}
          setCatalogPage={catalog.setCatalogPage}
          quickAddLine={draft.quickAddLine}
          openVariantModal={modal.openVariantModal}
          removeLine={draft.removeLine}
          stepLineQuantity={draft.stepLineQuantity}
          updateLineQuantity={draft.updateLineQuantity}
          onCloseCreate={create.closeCreate}
          onSubmitRequest={create.submitRequest}
        />
      ) : (
        <BranchReplenishmentRequestsListView
          activeRequestTab={list.activeRequestTab}
          cancellingRequestId={list.cancellingRequestId}
          filteredRequests={list.filteredRequests}
          inputStyle={inputStyle}
          listSearch={list.listSearch}
          loading={list.loading}
          openActionsMenu={list.openActionsMenu}
          requests={list.requests}
          sectionStyle={sectionStyle}
          setActiveRequestTab={list.setActiveRequestTab}
          setListSearch={list.setListSearch}
          setOpenActionsMenu={list.setOpenActionsMenu}
          getRequestTotalQuantity={list.getRequestTotalQuantity}
          getRequestTotalAmount={list.getRequestTotalAmount}
          cancelRequest={list.cancelRequest}
        />
      )}

      <BranchReplenishmentVariantModal
        inputStyle={inputStyle}
        sectionStyle={sectionStyle}
        isVariantModalOpen={modal.isVariantModalOpen}
        selectedVariant={modal.selectedVariant}
        selectedVariantImages={modal.selectedVariantImages}
        variantMeta={modal.variantMeta}
        variantModalLoading={modal.variantModalLoading}
        variantModalQuantity={modal.variantModalQuantity}
        variantModalError={modal.variantModalError}
        isSelectedVariantOutOfStock={modal.isSelectedVariantOutOfStock}
        selectedVariantStock={modal.selectedVariantStock}
        selectedVariantLineTotal={modal.selectedVariantLineTotal}
        closeVariantModal={modal.closeVariantModal}
        confirmVariantSelection={modal.confirmVariantSelection}
        setVariantModalQuantity={modal.setVariantModalQuantity}
        stepModalQuantity={modal.stepModalQuantity}
      />

      {list.error ? (
        <Typography variant="caption" tone="warning">{list.error}</Typography>
      ) : null}
    </section>
  );
}
