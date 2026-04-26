type Props = {
  totalItems: number;
  totalQuantity: number;
  currencyMode: 'USD' | 'UZS';
  subtotal: number;
  resolvedAppliedDiscountAmount: number;
  resolvedAmountToPay: number;
  isReturnMode: boolean;
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  rowsLength: number;
  finishActionLabel: string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  onFinishSale: () => void;
};

export function SalesWindowOverviewPanel({
  totalItems,
  totalQuantity,
  currencyMode,
  subtotal,
  resolvedAppliedDiscountAmount,
  resolvedAmountToPay,
  isReturnMode,
  isSavingSale,
  isArchiveActionLoading,
  rowsLength,
  finishActionLabel,
  formatCurrency,
  onFinishSale,
}: Props) {
  return (
    <div className="pos-overview">
      <div className="pos-overview-item">
        <span className="pos-overview-label">Mahsulot turi</span>
        <strong className="pos-overview-value">{totalItems} ta</strong>
      </div>
      <div className="pos-overview-item">
        <span className="pos-overview-label">Jami miqdor</span>
        <strong className="pos-overview-value">{totalQuantity} dona</strong>
      </div>
      <div className="pos-overview-item">
        <span className="pos-overview-label">Valyuta</span>
        <strong className="pos-overview-value">
          {currencyMode === 'USD' ? 'Dollar (USD)' : "So'm (UZS)"}
        </strong>
      </div>
      <div className="pos-overview-item">
        <span className="pos-overview-label">Jami summa</span>
        <strong className="pos-overview-value">{formatCurrency(subtotal)}</strong>
      </div>
      <div className="pos-overview-item">
        <span className="pos-overview-label">Chegirma</span>
        <strong className="pos-overview-value">
          {formatCurrency(resolvedAppliedDiscountAmount)}
        </strong>
      </div>
      <div className="pos-overview-item is-final">
        <span className="pos-overview-label">
          {isReturnMode ? 'Qaytariladi' : "To'lanadi"}
        </span>
        <strong className="pos-overview-value">{formatCurrency(resolvedAmountToPay)}</strong>
      </div>
      <button
        type="button"
        className={`pos-overview-item pos-overview-finish-btn ${isReturnMode ? 'is-return' : ''}`}
        disabled={isSavingSale || isArchiveActionLoading || rowsLength === 0}
        onClick={onFinishSale}
      >
        {isSavingSale
          ? 'Yakunlanmoqda...'
          : isReturnMode
            ? 'Qaytarishni yakunlash'
            : finishActionLabel}
      </button>
    </div>
  );
}
