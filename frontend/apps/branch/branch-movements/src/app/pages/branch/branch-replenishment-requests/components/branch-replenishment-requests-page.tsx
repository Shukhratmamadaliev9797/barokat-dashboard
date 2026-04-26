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
  const sourceWarehouseId = 1;
  const inputStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;
  const sectionStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
  } as const;

  const { isBranchUser, primaryBranchId, primaryBranchName, userLabel } = useBranchUserContext();
  const list = useBranchReplenishmentRequestsList(primaryBranchId, sourceWarehouseId);
  const draft = useBranchReplenishmentDraftLines();

  const realCatalog = useBranchReplenishmentCatalog({
    isBranchUser,
    isCreateOpen: true,
    sourceWarehouseId,
    onSearchError: draft.setFormError,
  });

  const resetCreateForm = () => {
    realCatalog.setCatalogQuery('');
    realCatalog.setCatalogItemType('book');
    realCatalog.setFilterCategoryId('');
    realCatalog.setFilterAuthorId('');
    realCatalog.setFilterPublisherId('');
    realCatalog.setFilterStock('all');
    realCatalog.setCatalogPage(1);
    realCatalog.setVariantOptions([]);
    draft.resetDraft();
  };

  const create = useBranchReplenishmentCreateSubmit({
    sourceWarehouseId,
    primaryBranchId,
    draftLines: draft.draftLines,
    setRequests: list.setRequests,
    onResetCreateForm: resetCreateForm,
    setFormError: draft.setFormError,
  });

  const modal = useBranchReplenishmentVariantModal({
    appendDraftLine: draft.appendDraftLine,
    draftQuantityByVariant: (variantId) =>
      draft.draftLines.find((line) => line.bookVariantId === variantId)?.requestedQuantity ?? 0,
    onAfterConfirm: () => {
      draft.setFormError('');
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
          userLabel={userLabel}
          formError={draft.formError}
          submitting={create.submitting}
          draftLines={draft.draftLines}
          catalogItemType={realCatalog.catalogItemType}
          catalogQuery={realCatalog.catalogQuery}
          filterCategoryId={realCatalog.filterCategoryId}
          filterAuthorId={realCatalog.filterAuthorId}
          filterPublisherId={realCatalog.filterPublisherId}
          filterStock={realCatalog.filterStock}
          categoryOptions={realCatalog.categoryOptions}
          authorOptions={realCatalog.authorOptions}
          publisherOptions={realCatalog.publisherOptions}
          isSearching={realCatalog.isSearching}
          pagedCatalogItems={realCatalog.pagedCatalogItems}
          catalogPage={realCatalog.catalogPage}
          catalogTotalPages={realCatalog.catalogTotalPages}
          setCatalogItemType={realCatalog.setCatalogItemType}
          setCatalogQuery={realCatalog.setCatalogQuery}
          setFilterCategoryId={realCatalog.setFilterCategoryId}
          setFilterAuthorId={realCatalog.setFilterAuthorId}
          setFilterPublisherId={realCatalog.setFilterPublisherId}
          setFilterStock={realCatalog.setFilterStock}
          setCatalogPage={realCatalog.setCatalogPage}
          quickAddLine={draft.quickAddLine}
          openVariantModal={modal.openVariantModal}
          removeLine={draft.removeLine}
          stepLineQuantity={draft.stepLineQuantity}
          updateLineQuantity={draft.updateLineQuantity}
          updateLineBranchSalePrice={draft.updateLineBranchSalePrice}
          onCloseCreate={create.closeCreate}
          onSubmitRequest={create.submitRequest}
        />
      ) : (
        <BranchReplenishmentRequestsListView
          inputStyle={inputStyle}
          sectionStyle={sectionStyle}
          listSearch={list.listSearch}
          fromDate={list.fromDate}
          toDate={list.toDate}
          setListSearch={list.setListSearch}
          setFromDate={list.setFromDate}
          setToDate={list.setToDate}
          activeRequestTab={list.activeRequestTab}
          setActiveRequestTab={list.setActiveRequestTab}
          filteredRequests={list.filteredRequests}
          requests={list.requests}
          loading={list.loading}
          openActionsMenu={list.openActionsMenu}
          setOpenActionsMenu={list.setOpenActionsMenu}
          cancellingRequestId={list.cancellingRequestId}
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

      {list.error ? <Typography variant="caption" tone="warning">{list.error}</Typography> : null}
    </section>
  );
}
