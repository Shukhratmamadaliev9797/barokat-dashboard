import type { CSSProperties } from 'react';
import { REFUND_TABS } from '../constants/online-refunds.constants';
import type { RefundFilterTab } from '../types/online-refunds.types';

type Props = {
  activeTab: RefundFilterTab;
  panelStyle: CSSProperties;
  panelStrongStyle: CSSProperties;
  onChange: (tab: RefundFilterTab) => void;
};

export function OnlineRefundsTabs({
  activeTab,
  panelStyle,
  panelStrongStyle,
  onChange,
}: Props) {
  const activeBackground: Record<RefundFilterTab, string> = {
    requested:
      'color-mix(in srgb, var(--color-warning, #f59e0b) 18%, var(--color-panel))',
    approved:
      'color-mix(in srgb, var(--color-success, #22c55e) 18%, var(--color-panel))',
    received:
      'color-mix(in srgb, var(--color-primary, #2563eb) 18%, var(--color-panel))',
    paid:
      'color-mix(in srgb, var(--color-accent, #16a34a) 18%, var(--color-panel))',
    cancelled:
      'color-mix(in srgb, var(--color-danger, #ef4444) 18%, var(--color-panel))',
  };

  const iconColorByTab: Record<RefundFilterTab, string> = {
    requested: 'var(--color-warning, #f59e0b)',
    approved: 'var(--color-success, #22c55e)',
    received: 'var(--color-primary, #2563eb)',
    paid: 'var(--color-accent, #16a34a)',
    cancelled: 'var(--color-danger, #ef4444)',
  };

  const activeLineColor: Record<RefundFilterTab, string> = {
    requested: 'var(--color-warning, #f59e0b)',
    approved: 'var(--color-success, #22c55e)',
    received: 'var(--color-primary, #2563eb)',
    paid: 'var(--color-accent, #16a34a)',
    cancelled: 'var(--color-danger, #ef4444)',
  };

  return (
    <div
      className="inline-flex flex-wrap overflow-hidden rounded-xl border"
      style={{ ...panelStrongStyle, borderColor: 'var(--color-slate-border)' }}
    >
      {REFUND_TABS.map((tab, index) => {
        const isActive = activeTab === tab.key;
        const iconColor = iconColorByTab[tab.key];
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors first:rounded-l-xl last:rounded-r-xl"
            style={{
              backgroundColor: isActive
                ? activeBackground[tab.key]
                : panelStyle.backgroundColor,
              color: 'var(--color-title)',
              borderLeft:
                index > 0 ? '1px solid var(--color-slate-border)' : 'none',
              boxShadow: isActive
                ? `inset 0 -2px 0 ${activeLineColor[tab.key]}`
                : 'none',
            }}
          >
            {tab.key === 'requested' ? (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            ) : null}
            {tab.key === 'approved' ? (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m8.5 12.5 2.5 2.5 4.5-5" />
              </svg>
            ) : null}
            {tab.key === 'received' ? (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7h18" />
                <path d="M6 7v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            ) : null}
            {tab.key === 'paid' ? (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12h8" />
                <path d="M12 8v8" />
              </svg>
            ) : null}
            {tab.key === 'cancelled' ? (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m15 9-6 6" />
                <path d="m9 9 6 6" />
              </svg>
            ) : null}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
