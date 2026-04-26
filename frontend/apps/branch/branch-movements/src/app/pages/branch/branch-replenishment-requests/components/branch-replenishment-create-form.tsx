import { FormEvent } from 'react';
import {
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { DraftLine, NamedItem } from '../types';
import { BranchReplenishmentCatalogFilters } from './branch-replenishment-catalog-filters';
import { BranchReplenishmentCatalogTable } from './branch-replenishment-catalog-table';
import { BranchReplenishmentCreateDirection } from './branch-replenishment-create-direction';
import { BranchReplenishmentSelectedLines } from './branch-replenishment-selected-lines';

type Props = {
  inputStyle: React.CSSProperties;
  primaryBranchId: number | null;
  primaryBranchName: string;
  userLabel: string;
  formError: string;
  submitting: boolean;
  draftLines: DraftLine[];
  catalogItemType: 'book' | 'product';
  catalogQuery: string;
  filterCategoryId: string;
  filterAuthorId: string;
  filterPublisherId: string;
  filterStock: 'all' | 'in_stock' | 'out_of_stock';
  categoryOptions: NamedItem[];
  authorOptions: NamedItem[];
  publisherOptions: NamedItem[];
  isSearching: boolean;
  pagedCatalogItems: Array<any>;
  catalogPage: number;
  catalogTotalPages: number;
  setCatalogItemType: (value: 'book' | 'product') => void;
  setCatalogQuery: (value: string) => void;
  setFilterCategoryId: (value: string) => void;
  setFilterAuthorId: (value: string) => void;
  setFilterPublisherId: (value: string) => void;
  setFilterStock: (value: 'all' | 'in_stock' | 'out_of_stock') => void;
  setCatalogPage: (updater: number | ((prev: number) => number)) => void;
  quickAddLine: (item: any) => void;
  openVariantModal: (item: any) => void;
  removeLine: (bookVariantId: number) => void;
  stepLineQuantity: (bookVariantId: number, delta: number) => void;
  updateLineQuantity: (bookVariantId: number, value: string) => void;
  updateLineBranchSalePrice: (bookVariantId: number, value: string) => void;
  onCloseCreate: () => void;
  onSubmitRequest: (event: FormEvent<HTMLFormElement>) => void;
};

export function BranchReplenishmentCreateForm(props: Props) {
  const {
    inputStyle,
    primaryBranchId,
    primaryBranchName,
    userLabel,
    formError,
    submitting,
    draftLines,
    catalogItemType,
    catalogQuery,
    filterCategoryId,
    filterAuthorId,
    filterPublisherId,
    filterStock,
    categoryOptions,
    authorOptions,
    publisherOptions,
    isSearching,
    pagedCatalogItems,
    catalogPage,
    catalogTotalPages,
    setCatalogItemType,
    setCatalogQuery,
    setFilterCategoryId,
    setFilterAuthorId,
    setFilterPublisherId,
    setFilterStock,
    setCatalogPage,
    quickAddLine,
    openVariantModal,
    removeLine,
    stepLineQuantity,
    updateLineQuantity,
    updateLineBranchSalePrice,
    onCloseCreate,
    onSubmitRequest,
  } = props;

  return (
    <form className="space-y-4" onSubmit={(event) => void onSubmitRequest(event)}>
      <BranchReplenishmentCreateDirection
        inputStyle={inputStyle}
        primaryBranchId={primaryBranchId}
        primaryBranchName={primaryBranchName}
        userLabel={userLabel}
      />

      <div className="space-y-2">
        <SectionContainer label="Qidiruv va filtrlar">
          <BranchReplenishmentCatalogFilters
            inputStyle={inputStyle}
            catalogItemType={catalogItemType}
            catalogQuery={catalogQuery}
            filterCategoryId={filterCategoryId}
            filterAuthorId={filterAuthorId}
            filterPublisherId={filterPublisherId}
            filterStock={filterStock}
            categoryOptions={categoryOptions}
            authorOptions={authorOptions}
            publisherOptions={publisherOptions}
            setCatalogItemType={setCatalogItemType}
            setCatalogQuery={setCatalogQuery}
            setFilterCategoryId={setFilterCategoryId}
            setFilterAuthorId={setFilterAuthorId}
            setFilterPublisherId={setFilterPublisherId}
            setFilterStock={setFilterStock}
          />
        </SectionContainer>
        <BranchReplenishmentCatalogTable
          inputStyle={inputStyle}
          isSearching={isSearching}
          pagedCatalogItems={pagedCatalogItems}
          draftLines={draftLines}
          catalogPage={catalogPage}
          catalogTotalPages={catalogTotalPages}
          setCatalogPage={setCatalogPage}
          quickAddLine={quickAddLine}
          removeLine={removeLine}
          openVariantModal={openVariantModal}
        />
      </div>

      <BranchReplenishmentSelectedLines
        inputStyle={inputStyle}
        draftLines={draftLines}
        removeLine={removeLine}
        stepLineQuantity={stepLineQuantity}
        updateLineQuantity={updateLineQuantity}
        updateLineBranchSalePrice={updateLineBranchSalePrice}
      />
      {formError ? (
        <Typography variant="caption" tone="warning">{formError}</Typography>
      ) : null}

      <div className="flex flex-wrap items-center justify-end gap-3">
        <IconOutlineButton
          type="button"
          label="Bekor qilish"
          size="sm"
          icon={<DeleteIcon size={16} />}
          iconColor="var(--color-red)"
          onClick={onCloseCreate}
          disabled={submitting}
        />
        <IconOutlineButton
          label={submitting ? 'Yuborilmoqda...' : 'Buyurtma yuborish'}
          size="sm"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          type="submit"
          disabled={submitting}
        />
      </div>
    </form>
  );
}
