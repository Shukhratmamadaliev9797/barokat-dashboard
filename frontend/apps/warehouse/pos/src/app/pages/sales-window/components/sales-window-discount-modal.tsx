import type { DiscountMode } from '../types';

type Props = {
  isOpen: boolean;
  currencyMode: 'USD' | 'UZS';
  discountModeDraft: DiscountMode;
  discountValueDraft: string;
  subtotal: number;
  draftResolved: { amount: number; percent: number };
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  onClose: () => void;
  onSave: () => void;
  setDiscountModeDraft: (value: DiscountMode) => void;
  setDiscountValueDraft: (value: string) => void;
};

export function SalesWindowDiscountModal({
  isOpen,
  currencyMode,
  discountModeDraft,
  discountValueDraft,
  subtotal,
  draftResolved,
  formatCurrency,
  onClose,
  onSave,
  setDiscountModeDraft,
  setDiscountValueDraft,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className="pos-modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="pos-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chegirma oynasi"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 className="pos-modal-title">Chegirma kiritish</h3>
        <div className="pos-modal-mode">
          <button
            type="button"
            className={`pos-mode-btn ${discountModeDraft === 'percent' ? 'is-active' : ''}`}
            onClick={() => setDiscountModeDraft('percent')}
          >
            Foiz (%)
          </button>
          <button
            type="button"
            className={`pos-mode-btn ${discountModeDraft === 'amount' ? 'is-active' : ''}`}
            onClick={() => setDiscountModeDraft('amount')}
          >
            Narx ({currencyMode === 'USD' ? 'USD' : "so'm"})
          </button>
        </div>
        <label className="pos-modal-label" htmlFor="discount-input">
          {discountModeDraft === 'percent' ? 'Chegirma foizi' : 'Chegirma summasi'}
        </label>
        <input
          id="discount-input"
          className="pos-modal-input"
          inputMode="decimal"
          value={discountValueDraft}
          onChange={(event) => setDiscountValueDraft(event.target.value)}
          placeholder={discountModeDraft === 'percent' ? 'Masalan: 10' : 'Masalan: 25000'}
        />
        <div className="pos-modal-overview">
          <div className="pos-modal-overview-row">
            <span>Umumiy summa:</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div className="pos-modal-overview-row">
            <span>Chegirma:</span>
            <strong>{formatCurrency(draftResolved.amount)}</strong>
          </div>
          <div className="pos-modal-overview-row">
            <span>Foizda:</span>
            <strong>{draftResolved.percent.toFixed(2)}%</strong>
          </div>
        </div>
        <div className="pos-modal-actions">
          <button type="button" className="pos-modal-btn ghost" onClick={onClose}>
            Bekor qilish
          </button>
          <button type="button" className="pos-modal-btn primary" onClick={onSave}>
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}

