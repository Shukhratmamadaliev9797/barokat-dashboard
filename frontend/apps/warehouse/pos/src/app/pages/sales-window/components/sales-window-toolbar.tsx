import { useEffect, useState } from 'react';
import type { BannerState } from '../types';

type Props = {
  banner: BannerState | null;
  theme: 'light' | 'dark';
  onBack: () => void;
  onToggleTheme: () => void;
  isReturnMode: boolean;
  onCancelReturn: () => void;
};

type RevisionPollingToggleDetail = { enabled?: boolean };
const REVISION_POLLING_STORAGE_KEY = 'barakot-revision-polling-enabled';
const REVISION_POLLING_TOGGLE_EVENT = 'barakot:revision-polling-toggle';

function readRevisionPollingEnabled() {
  try {
    return window.localStorage.getItem(REVISION_POLLING_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeRevisionPollingEnabled(enabled: boolean) {
  try {
    if (enabled) {
      window.localStorage.setItem(REVISION_POLLING_STORAGE_KEY, '1');
      return;
    }
    window.localStorage.removeItem(REVISION_POLLING_STORAGE_KEY);
  } catch {
    // no-op
  }
}

export function SalesWindowToolbar({
  banner,
  theme,
  onBack,
  onToggleTheme,
  isReturnMode,
  onCancelReturn,
}: Props) {
  const [isRevisionInProgress, setIsRevisionInProgress] = useState(false);
  const [isRevisionPollingEnabled, setIsRevisionPollingEnabled] = useState(() =>
    readRevisionPollingEnabled(),
  );

  useEffect(() => {
    let isCancelled = false;
    const apiBase = (
      import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
    ).replace(/\/$/, '');

    const checkRevisionState = async () => {
      try {
        const response = await fetch(
          `${apiBase}/inventory-documents?page=1&limit=1&status=in_progress`,
          { credentials: 'include' },
        );
        if (!response.ok) {
          if (!isCancelled) setIsRevisionInProgress(false);
          return;
        }
        const payload = (await response.json().catch(() => null)) as
          | {
              total?: unknown;
              data?: unknown[];
              items?: unknown[];
              results?: unknown[];
            }
          | null;
        const total = Number(payload?.total ?? 0);
        const hasActiveRevision =
          Number.isFinite(total) && total > 0
            ? true
            : (Array.isArray(payload?.data) && payload.data.length > 0) ||
              (Array.isArray(payload?.items) && payload.items.length > 0) ||
              (Array.isArray(payload?.results) && payload.results.length > 0);
        if (isCancelled) return;
        setIsRevisionInProgress(hasActiveRevision);
        if (hasActiveRevision && !isRevisionPollingEnabled) {
          setIsRevisionPollingEnabled(true);
          writeRevisionPollingEnabled(true);
        } else if (!hasActiveRevision && isRevisionPollingEnabled) {
          setIsRevisionPollingEnabled(false);
          writeRevisionPollingEnabled(false);
        }
      } catch {
        if (!isCancelled) setIsRevisionInProgress(false);
      }
    };

    if (!isRevisionPollingEnabled) {
      setIsRevisionInProgress(false);
      return () => {
        isCancelled = true;
      };
    }

    void checkRevisionState();
    const intervalId = window.setInterval(() => {
      void checkRevisionState();
    }, 3000);

    return () => {
      isCancelled = true;
      window.clearInterval(intervalId);
    };
  }, [isRevisionPollingEnabled]);

  useEffect(() => {
    const handleToggle = (event: Event) => {
      const detail = (event as CustomEvent<RevisionPollingToggleDetail>).detail;
      const enabled = Boolean(detail?.enabled);
      setIsRevisionPollingEnabled(enabled);
      writeRevisionPollingEnabled(enabled);
      if (!enabled) {
        setIsRevisionInProgress(false);
      }
    };
    window.addEventListener(
      REVISION_POLLING_TOGGLE_EVENT,
      handleToggle as EventListener,
    );
    return () => {
      window.removeEventListener(
        REVISION_POLLING_TOGGLE_EVENT,
        handleToggle as EventListener,
      );
    };
  }, []);

  return (
    <div className="pos-toolbar">
      <div className="pos-toolbar-notice">
        {banner ? <div className={`pos-banner pos-banner-${banner.tone}`}>{banner.text}</div> : null}
      </div>
      {isRevisionInProgress ? (
        <div className="pos-toolbar-btn pos-toolbar-live" aria-live="polite">
          <span>Reviziya jarayonda</span>
          <span className="pos-toolbar-live-dot" aria-hidden="true" />
        </div>
      ) : null}
      {isReturnMode ? (
        <button
          type="button"
          className="pos-toolbar-btn pos-toolbar-btn-danger"
          onClick={onCancelReturn}
        >
          Bekor qilish
        </button>
      ) : null}
      <button type="button" className="pos-toolbar-btn" onClick={onToggleTheme}>
        <span className="pos-toolbar-icon" aria-hidden="true">
          {theme === 'dark' ? (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3c.5 0 .99.05 1.47.14A7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </span>
        {theme === 'dark' ? "Yorug'" : 'Tungi'}
      </button>
      <button type="button" className="pos-toolbar-btn" onClick={onBack}>
        <span className="pos-toolbar-icon" aria-hidden="true">
          {'<-'}
        </span>
        Qaytish
      </button>
    </div>
  );
}
