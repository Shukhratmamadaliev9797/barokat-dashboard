import type { RefObject } from 'react';
import { SalesWindowToolbar } from './sales-window-toolbar';
import { SalesWindowMainSection } from './sales-window-main-section';
import { SalesWindowActionsPanel } from './sales-window-actions-panel';
import type { BannerState, PosRowItem, SearchStatus, SellerOption } from '../types';
import type { SalesWindowActionConfig } from '../constants';

type Props = {
  banner: BannerState | null;
  theme: 'light' | 'dark';
  onBack: () => void;
  onToggleTheme: () => void;
  onCancelReturn: () => void;
  liveTime: string;
  sellerStatus: SearchStatus;
  selectedSeller: SellerOption | null;
  selectedPartyName: string | null;
  usdRate: number | null;
  showDiscountBadge: boolean;
  appliedDiscountPercent: number;
  appliedDiscountAmount: number;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onOpenSearchModal: () => void;
  rows: PosRowItem[];
  isReturnMode: boolean;
  returnSourceSale: unknown;
  changeQuantity: (variantId: number, delta: number) => void;
  setQuantityFromInput: (variantId: number, rawValue: string) => void;
  removeRow: (variantId: number) => void;
  totalItems: number;
  totalQuantity: number;
  currencyMode: 'USD' | 'UZS';
  subtotal: number;
  partyPaymentAmountInput: string;
  setPartyPaymentAmountInput: (value: string) => void;
  partyDueDateInput: string;
  setPartyDueDateInput: (value: string) => void;
  resolvedPartyDebtAmount: number;
  resolvedAmountToPay: number;
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  finishActionLabel: string;
  onFinishSale: () => void;
  formatMoney: (value: number, currency?: 'UZS' | 'USD') => string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  mainActions: SalesWindowActionConfig[];
  paymentActions: SalesWindowActionConfig[];
  noteText: string;
  setNoteText: (value: string) => void;
  applyNumpadAction: (action: string) => void;
  resolveActionLabel: (action: SalesWindowActionConfig) => string;
  resolveActionIcon: (action: SalesWindowActionConfig) => string;
  resolveActionActive: (action: SalesWindowActionConfig) => boolean;
  isActionDisabled: (actionKey: string) => boolean;
  resolveActionClick: (action: SalesWindowActionConfig) => () => void;
};

export function SalesWindowShell(props: Props) {
  return (
    <main className="pos-root">
      <SalesWindowToolbar
        banner={props.banner}
        theme={props.theme}
        onBack={props.onBack}
        onToggleTheme={props.onToggleTheme}
        isReturnMode={props.isReturnMode}
        onCancelReturn={props.onCancelReturn}
      />
      <div className="pos-frame">
        <div className="pos-content">
          <SalesWindowMainSection
            liveTime={props.liveTime}
            sellerStatus={props.sellerStatus}
            sellerDisplayName={props.selectedSeller?.displayName ?? null}
            selectedPartyName={props.selectedPartyName}
            usdRate={props.usdRate}
            showDiscountBadge={props.showDiscountBadge}
            appliedDiscountPercent={props.appliedDiscountPercent}
            appliedDiscountAmount={props.appliedDiscountAmount}
            searchInputRef={props.searchInputRef}
            onOpenSearchModal={props.onOpenSearchModal}
            rows={props.rows}
            isReturnMode={props.isReturnMode}
            returnSourceSale={props.returnSourceSale}
            changeQuantity={props.changeQuantity}
            setQuantityFromInput={props.setQuantityFromInput}
            removeRow={props.removeRow}
            totalItems={props.totalItems}
            totalQuantity={props.totalQuantity}
            currencyMode={props.currencyMode}
            subtotal={props.subtotal}
            partyPaymentAmountInput={props.partyPaymentAmountInput}
            setPartyPaymentAmountInput={props.setPartyPaymentAmountInput}
            partyDueDateInput={props.partyDueDateInput}
            setPartyDueDateInput={props.setPartyDueDateInput}
            resolvedPartyDebtAmount={props.resolvedPartyDebtAmount}
            resolvedAmountToPay={props.resolvedAmountToPay}
            isSavingSale={props.isSavingSale}
            isArchiveActionLoading={props.isArchiveActionLoading}
            finishActionLabel={props.finishActionLabel}
            onFinishSale={props.onFinishSale}
            formatMoney={props.formatMoney}
            formatCurrency={props.formatCurrency}
          />
          <SalesWindowActionsPanel
            isSavingSale={props.isSavingSale}
            isArchiveActionLoading={props.isArchiveActionLoading}
            mainActions={props.mainActions}
            paymentActions={props.paymentActions}
            noteText={props.noteText}
            setNoteText={props.setNoteText}
            applyNumpadAction={props.applyNumpadAction}
            resolveActionLabel={props.resolveActionLabel}
            resolveActionIcon={props.resolveActionIcon}
            resolveActionActive={props.resolveActionActive}
            isActionDisabled={props.isActionDisabled}
            resolveActionClick={props.resolveActionClick}
          />
        </div>
      </div>
    </main>
  );
}
