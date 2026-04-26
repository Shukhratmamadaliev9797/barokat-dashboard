import { Button, Typography } from '@frontend-nx2/ui';
import type { CSSProperties, FormEvent } from 'react';
import type { BookVariantSearchItem, DraftLine, NamedItem } from '../types';
import { BranchReplenishmentCatalogFilters } from './branch-replenishment-catalog-filters';
import { BranchReplenishmentCatalogTable } from './branch-replenishment-catalog-table';
import { BranchReplenishmentCreateDirection } from './branch-replenishment-create-direction';
import { BranchReplenishmentSelectedLines } from './branch-replenishment-selected-lines';

type Props = {
  inputStyle: CSSProperties;
  primaryBranchId: number | null;
  primaryBranchName: string;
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
  pagedCatalogItems: Array<BookVariantSearchItem & { authorId?: number | null; publisherId?: number | null; categoryId?: number | null }>;
  catalogPage: number;
  catalogTotalPages: number;
  setCatalogItemType: (value: 'book' | 'product') => void;
  setCatalogQuery: (value: string) => void;
  setFilterCategoryId: (value: string) => void;
  setFilterAuthorId: (value: string) => void;
  setFilterPublisherId: (value: string) => void;
  setFilterStock: (value: 'all' | 'in_stock' | 'out_of_stock') => void;
  setCatalogPage: (next: number | ((prev: number) => number)) => void;
  quickAddLine: (item: BookVariantSearchItem) => void;
  openVariantModal: (item: BookVariantSearchItem) => Promise<void>;
  removeLine: (bookVariantId: number) => void;
  stepLineQuantity: (bookVariantId: number, delta: number) => void;
  updateLineQuantity: (bookVariantId: number, value: string) => void;
  onCloseCreate: () => void;
  onSubmitRequest: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export function BranchReplenishmentCreateForm(props: Props) {
  const {
    inputStyle,
    primaryBranchId,
    primaryBranchName,
    formError,
    submitting,
    draftLines,
    onCloseCreate,
    onSubmitRequest,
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
  } = props;

  return (
    <div className="space-y-4">
      <form className="space-y-4" onSubmit={(event) => void onSubmitRequest(event)}>
        <BranchReplenishmentCreateDirection
          inputStyle={inputStyle}
          primaryBranchId={primaryBranchId}
          primaryBranchName={primaryBranchName}
        />

        <div className="space-y-2">
          <Typography variant="label" tone="title">Qidiruv va filtrlar</Typography>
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
          <BranchReplenishmentCatalogTable
            inputStyle={inputStyle}
            isSearching={isSearching}
            pagedCatalogItems={pagedCatalogItems}
            catalogPage={catalogPage}
            catalogTotalPages={catalogTotalPages}
            setCatalogPage={setCatalogPage}
            quickAddLine={quickAddLine}
            openVariantModal={openVariantModal}
          />
        </div>

        <BranchReplenishmentSelectedLines
          draftLines={draftLines}
          inputStyle={inputStyle}
          removeLine={removeLine}
          stepLineQuantity={stepLineQuantity}
          updateLineQuantity={updateLineQuantity}
        />

        {formError ? (
          <Typography variant="caption" tone="warning">{formError}</Typography>
        ) : null}

        <div className="flex justify-end gap-2">
          <Button type="button" label="Bekor qilish" tone="neutral" size="sm" onClick={onCloseCreate} />
          <Button
            label={submitting ? 'Yuborilmoqda...' : 'Buyurtma yuborish'}
            tone="primary"
            size="sm"
            type="submit"
            disabled={submitting}
          />
        </div>
      </form>
    </div>
  );
}
