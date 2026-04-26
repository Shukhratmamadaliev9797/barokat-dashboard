import type { RefObject } from 'react';
import { InfoBlock } from './info-block';
import { SalesWindowProductsTable } from './sales-window-products-table';
import { SalesWindowOverviewPanel } from './sales-window-overview-panel';
import type { PosRowItem } from '../types';

type Props = {
  liveTime: string;
  sellerStatus: 'idle' | 'loading' | 'success' | 'error';
  sellerDisplayName: string | null;
  usdRate: number | null;
  appliedDiscountPercent: number;
  appliedDiscountAmount: number;
  showDiscountBadge: boolean;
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
  resolvedAmountToPay: number;
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  finishActionLabel: string;
  onFinishSale: () => void;
  formatMoney: (value: number, currency?: 'UZS' | 'USD') => string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
};

export function SalesWindowMainSection({
  liveTime,
  sellerStatus,
  sellerDisplayName,
  usdRate,
  appliedDiscountPercent,
  appliedDiscountAmount,
  showDiscountBadge,
  searchInputRef,
  onOpenSearchModal,
  rows,
  isReturnMode,
  returnSourceSale,
  changeQuantity,
  setQuantityFromInput,
  removeRow,
  totalItems,
  totalQuantity,
  currencyMode,
  subtotal,
  resolvedAmountToPay,
  isSavingSale,
  isArchiveActionLoading,
  finishActionLabel,
  onFinishSale,
  formatMoney,
  formatCurrency,
}: Props) {
  return (
    <section className="pos-main">
      <div className="pos-info-grid">
        <InfoBlock label="Hozirgi vaqt" value={liveTime} />
        <InfoBlock
          label="Sotuvchi"
          value={sellerStatus === 'loading' ? 'Yuklanmoqda...' : (sellerDisplayName ?? 'Aniqlanmadi')}
        />
        <InfoBlock
          label="Dollar kursi"
          value={usdRate ? `${formatMoney(usdRate, 'UZS')} so'm` : 'Mavjud emas'}
        />
      </div>
      {showDiscountBadge ? (
        <div className="pos-discount-badge">
          <span>Chegirma: {appliedDiscountPercent.toFixed(2)}%</span>
          <span>({formatCurrency(appliedDiscountAmount)})</span>
        </div>
      ) : null}
      <div className="pos-search-wrap">
        <input
          ref={searchInputRef}
          id="pos-search"
          value=""
          readOnly
          onClick={onOpenSearchModal}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onOpenSearchModal();
            }
          }}
          className="pos-search-input pos-search-trigger"
          placeholder="QR-code / Code / nom orqali qidiring..."
        />
      </div>
      <SalesWindowProductsTable
        rows={rows}
        isReturnMode={isReturnMode}
        returnSourceSale={returnSourceSale}
        changeQuantity={changeQuantity}
        setQuantityFromInput={setQuantityFromInput}
        removeRow={removeRow}
        formatCurrency={formatCurrency}
      />
      <SalesWindowOverviewPanel
        totalItems={totalItems}
        totalQuantity={totalQuantity}
        currencyMode={currencyMode}
        subtotal={subtotal}
        resolvedAppliedDiscountAmount={appliedDiscountAmount}
        resolvedAmountToPay={resolvedAmountToPay}
        isReturnMode={isReturnMode}
        isSavingSale={isSavingSale}
        isArchiveActionLoading={isArchiveActionLoading}
        rowsLength={rows.length}
        finishActionLabel={finishActionLabel}
        formatCurrency={formatCurrency}
        onFinishSale={onFinishSale}
      />
    </section>
  );
}
