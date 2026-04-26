type Props = {
  totalItems: number;
  totalQuantity: number;
  currencyMode: 'USD' | 'UZS';
  subtotal: number;
  resolvedAppliedDiscountAmount: number;
  selectedPartyName: string | null;
  partyPaymentAmountInput: string;
  setPartyPaymentAmountInput: (value: string) => void;
  partyDueDateInput: string;
  setPartyDueDateInput: (value: string) => void;
  resolvedPartyDebtAmount: number;
  resolvedAmountToPay: number;
  isReturnMode: boolean;
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  rowsLength: number;
  finishActionLabel: string;
  formatPartyPaymentInput: (raw: string, currency: 'UZS' | 'USD') => string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  onFinishSale: () => void;
};

export function SalesWindowOverviewPanel({
  totalItems,
  totalQuantity,
  currencyMode,
  subtotal,
  resolvedAppliedDiscountAmount,
  selectedPartyName,
  partyPaymentAmountInput,
  setPartyPaymentAmountInput,
  partyDueDateInput,
  setPartyDueDateInput,
  resolvedPartyDebtAmount,
  resolvedAmountToPay,
  isReturnMode,
  isSavingSale,
  isArchiveActionLoading,
  rowsLength,
  finishActionLabel,
  formatPartyPaymentInput,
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
      {selectedPartyName ? (
        <>
          <div className="pos-overview-item">
            <span className="pos-overview-label">Hozir to'laydi</span>
            <input
              value={partyPaymentAmountInput}
              onChange={(event) =>
                setPartyPaymentAmountInput(
                  formatPartyPaymentInput(event.target.value, currencyMode),
                )
              }
              placeholder=""
              inputMode="decimal"
              className="pos-overview-input"
            />
          </div>
          <div className="pos-overview-item">
            <span className="pos-overview-label">Muddat (to'lov sanasi)</span>
            <input
              type="date"
              value={partyDueDateInput}
              onChange={(event) => setPartyDueDateInput(event.target.value)}
              className="pos-overview-input"
            />
          </div>
          <div className="pos-overview-item">
            <span className="pos-overview-label">Qarzga yoziladi</span>
            <strong className="pos-overview-value">
              {formatCurrency(resolvedPartyDebtAmount)}
            </strong>
          </div>
        </>
      ) : null}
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

