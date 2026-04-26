import { ActionCard } from './action-card';
import { POS_NUMPAD_KEYS } from '../constants';
import type { SalesWindowActionConfig } from '../constants';

type Props = {
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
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

export function SalesWindowActionsPanel({
  isSavingSale,
  isArchiveActionLoading,
  mainActions,
  paymentActions,
  noteText,
  setNoteText,
  applyNumpadAction,
  resolveActionLabel,
  resolveActionIcon,
  resolveActionActive,
  isActionDisabled,
  resolveActionClick,
}: Props) {
  return (
    <aside className="pos-actions">
      <div className="pos-numpad" role="group" aria-label="Raqamli klaviatura">
        {POS_NUMPAD_KEYS.map((keyItem) => (
          <button
            key={`${keyItem.label}-${keyItem.action}`}
            type="button"
            className={`pos-numpad-btn ${keyItem.tone === 'danger' ? 'is-danger' : ''}`}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => applyNumpadAction(keyItem.action)}
            disabled={isSavingSale || isArchiveActionLoading}
          >
            {keyItem.label}
          </button>
        ))}
      </div>
      <div className="pos-actions-scroll">
        <div className="pos-actions-grid">
          {mainActions.map((action) => (
            <ActionCard
              key={action.key}
              label={resolveActionLabel(action)}
              icon={resolveActionIcon(action)}
              variant={action.variant}
              fullWidth={action.fullWidth}
              isActive={resolveActionActive(action)}
              danger={action.key === 'clear'}
              disabled={isActionDisabled(action.key)}
              onClick={resolveActionClick(action)}
            />
          ))}
        </div>
        {paymentActions.length > 0 ? <div className="pos-actions-divider" /> : null}
        <div className="pos-actions-payment-grid">
          {paymentActions.map((action) => (
            <ActionCard
              key={action.key}
              label={resolveActionLabel(action)}
              icon={resolveActionIcon(action)}
              variant={action.variant}
              fullWidth={action.fullWidth}
              isActive={resolveActionActive(action)}
              danger={action.key === 'clear'}
              disabled={isActionDisabled(action.key)}
              onClick={resolveActionClick(action)}
            />
          ))}
        </div>
        <textarea
          id="pos-note-input"
          className="pos-note-input"
          placeholder="Matn kiriting..."
          value={noteText}
          onChange={(event) => setNoteText(event.target.value)}
          rows={3}
        />
      </div>
    </aside>
  );
}

