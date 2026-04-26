import { ModalLayout } from '@frontend-nx2/ui';
import type { PartyOption, PartyType, SearchStatus } from '../types';

type Props = {
  isOpen: boolean;
  partyTab: PartyType;
  partyQuery: string;
  partyStatus: SearchStatus;
  isPartySearchPending: boolean;
  partyOptions: PartyOption[];
  selectedParty: PartyOption | null;
  onClose: () => void;
  setPartyTab: (value: PartyType) => void;
  setPartyQuery: (value: string) => void;
  setSelectedParty: (value: PartyOption | null) => void;
};

export function SalesWindowPartyModal({
  isOpen,
  partyTab,
  partyQuery,
  partyStatus,
  isPartySearchPending,
  partyOptions,
  selectedParty,
  onClose,
  setPartyTab,
  setPartyQuery,
  setSelectedParty,
}: Props) {
  if (!isOpen) return null;

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Tomonni tanlash"
      width="640px"
    >
      <div className="pos-modal pos-party-modal">
        <div className="pos-modal-mode pos-party-tab-grid">
          <button
            type="button"
            className={`pos-mode-btn ${partyTab === 'customer' ? 'is-active' : ''}`}
            onClick={() => setPartyTab('customer')}
          >
            Haridor
          </button>
          <button
            type="button"
            className={`pos-mode-btn ${partyTab === 'supplier' ? 'is-active' : ''}`}
            onClick={() => setPartyTab('supplier')}
          >
            Taminotchi
          </button>
        </div>
        <input
          className="pos-modal-input"
          value={partyQuery}
          onChange={(event) => setPartyQuery(event.target.value)}
          placeholder={
            partyTab === 'supplier'
              ? 'Yetkazib beruvchini qidiring...'
              : 'Haridorni qidiring...'
          }
        />
        <div className="pos-selector-list">
          {isPartySearchPending ? (
            <div className="pos-selector-empty" aria-hidden="true" />
          ) : partyStatus === 'loading' ? (
            <div className="pos-selector-empty">Yuklanmoqda...</div>
          ) : partyOptions.length === 0 ? (
            <div className="pos-selector-empty">
              {partyTab === 'supplier' ? 'Yetkazib beruvchi topilmadi' : 'Haridor topilmadi'}
            </div>
          ) : (
            partyOptions.map((item) => (
              <button
                key={`${item.type}-${item.id}`}
                type="button"
                className={`pos-selector-item ${selectedParty?.id === item.id && selectedParty.type === item.type ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedParty(item);
                  onClose();
                }}
              >
                <span className="pos-selector-title">{item.name}</span>
                <span className="pos-selector-subtitle">
                  {item.type === 'supplier' ? 'Ta`minotchi' : 'Mijoz'}
                  {item.phone ? ` - ${item.phone}` : ''}
                </span>
              </button>
            ))
          )}
        </div>
        <div className="pos-modal-actions">
          <button
            type="button"
            className="pos-modal-btn ghost"
            onClick={() => {
              setSelectedParty(null);
              onClose();
            }}
          >
            Tozalash
          </button>
          <button type="button" className="pos-modal-btn primary" onClick={onClose}>
            Tasdiqlash
          </button>
        </div>
      </div>
    </ModalLayout>
  );
}
