import {
  InventoryProductSearchModal,
  type InventoryProductSearchItem,
  type InventoryProductSearchStatus,
} from '@frontend-nx2/ui';
import { SalesWindowProductModal } from './sales-window-product-modal';
import { SalesWindowDiscountModal } from './sales-window-discount-modal';
import { SalesWindowPartyModal } from './sales-window-party-modal';
import type {
  PartyOption,
  PartyType,
  PosCatalogItem,
  SearchMode,
  SearchStatus,
} from '../types';

type Props = {
  isSearchModalOpen: boolean;
  search: string;
  searchMode: SearchMode;
  uiSearchStatus: InventoryProductSearchStatus;
  searchModalItems: (InventoryProductSearchItem & { catalogItem: PosCatalogItem })[];
  searchHasMore: boolean;
  setSearch: (value: string) => void;
  setSearchMode: (value: SearchMode) => void;
  loadMoreSearchResults: () => void;
  closeSearchModal: () => void;
  openProductPickerModal: (item: PosCatalogItem) => void;
  isProductModalOpen: boolean;
  selectedProduct: PosCatalogItem | null;
  selectedProductAvailableStock: number;
  productPriceMode: 'wholesale' | 'sale' | 'retail';
  productPriceDraft: string;
  productQuantityDraft: string;
  parsedProductPriceDraft: number;
  sanitizedProductQuantityDraft: number;
  productModalLineTotal: number;
  productModalError: string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  closeProductPickerModal: () => void;
  saveSelectedProductToTable: () => void;
  setProductPriceMode: (value: 'wholesale' | 'sale' | 'retail') => void;
  setProductPriceDraft: (value: string) => void;
  setProductQuantityDraft: (value: string) => void;
  setProductModalError: (value: string) => void;
  isDiscountModalOpen: boolean;
  currencyMode: 'USD' | 'UZS';
  discountModeDraft: 'percent' | 'amount';
  discountValueDraft: string;
  subtotal: number;
  draftResolved: { percent: number; amount: number };
  closeDiscountModal: () => void;
  saveDiscount: () => void;
  setDiscountModeDraft: (value: 'percent' | 'amount') => void;
  setDiscountValueDraft: (value: string) => void;
  isPartyModalOpen: boolean;
  partyTab: PartyType;
  partyQuery: string;
  partyStatus: SearchStatus;
  isPartySearchPending: boolean;
  partyOptions: PartyOption[];
  selectedParty: PartyOption | null;
  setIsPartyModalOpen: (value: boolean) => void;
  setPartyTab: (value: PartyType) => void;
  setPartyQuery: (value: string) => void;
  setSelectedParty: (value: PartyOption | null) => void;
};

export function SalesWindowPageInputModals(props: Props) {
  return (
    <>
      <InventoryProductSearchModal
        open={props.isSearchModalOpen}
        query={props.search}
        mode={props.searchMode}
        status={props.uiSearchStatus}
        items={props.searchModalItems}
        hasMore={props.searchHasMore}
        onQueryChange={props.setSearch}
        onModeChange={(mode) => props.setSearchMode(mode as SearchMode)}
        onReachEnd={props.loadMoreSearchResults}
        onClose={props.closeSearchModal}
        onSelect={(item) => props.openProductPickerModal(item.catalogItem)}
      />
      <SalesWindowProductModal
        isOpen={props.isProductModalOpen}
        selectedProduct={props.selectedProduct}
        selectedProductAvailableStock={props.selectedProductAvailableStock}
        productPriceMode={props.productPriceMode}
        productPriceDraft={props.productPriceDraft}
        productQuantityDraft={props.productQuantityDraft}
        parsedProductPriceDraft={props.parsedProductPriceDraft}
        sanitizedProductQuantityDraft={props.sanitizedProductQuantityDraft}
        productModalLineTotal={props.productModalLineTotal}
        productModalError={props.productModalError}
        formatCurrency={props.formatCurrency}
        onClose={props.closeProductPickerModal}
        onSave={props.saveSelectedProductToTable}
        setProductPriceMode={props.setProductPriceMode}
        setProductPriceDraft={props.setProductPriceDraft}
        setProductQuantityDraft={props.setProductQuantityDraft}
        setProductModalError={props.setProductModalError}
      />
      <SalesWindowDiscountModal
        isOpen={props.isDiscountModalOpen}
        currencyMode={props.currencyMode}
        discountModeDraft={props.discountModeDraft}
        discountValueDraft={props.discountValueDraft}
        subtotal={props.subtotal}
        draftResolved={props.draftResolved}
        formatCurrency={props.formatCurrency}
        onClose={props.closeDiscountModal}
        onSave={props.saveDiscount}
        setDiscountModeDraft={props.setDiscountModeDraft}
        setDiscountValueDraft={props.setDiscountValueDraft}
      />
      <SalesWindowPartyModal
        isOpen={props.isPartyModalOpen}
        partyTab={props.partyTab}
        partyQuery={props.partyQuery}
        partyStatus={props.partyStatus}
        isPartySearchPending={props.isPartySearchPending}
        partyOptions={props.partyOptions}
        selectedParty={props.selectedParty}
        onClose={() => props.setIsPartyModalOpen(false)}
        setPartyTab={props.setPartyTab}
        setPartyQuery={props.setPartyQuery}
        setSelectedParty={props.setSelectedParty}
      />
    </>
  );
}

