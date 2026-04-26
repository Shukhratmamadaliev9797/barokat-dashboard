import type { CSSProperties } from 'react';
import { ORDER_TABS } from '../constants/online-orders.constants';
import type { OrderStatusFilterTab } from '../types/online-orders.types';

type Props = {
  activeTab: OrderStatusFilterTab;
  panelStyle: CSSProperties;
  onChange: (tab: OrderStatusFilterTab) => void;
};

export function OnlineOrdersTabs({ activeTab, panelStyle, onChange }: Props) {
  const statusIconColor: Record<OrderStatusFilterTab, string> =
    {
      paid: 'var(--online-status-paid-text-idle)',
      delivered: 'var(--online-status-delivered-text-idle)',
      returned: '#2563eb',
      failed: 'var(--online-status-failed-text-idle)',
      cancelled: 'var(--online-status-cancelled-text-idle)',
    };

  const activeBackgroundByTab: Record<OrderStatusFilterTab, string> = {
    paid:
      'color-mix(in srgb, var(--online-status-paid-text-idle, #f59e0b) 18%, var(--color-panel))',
    delivered:
      'color-mix(in srgb, var(--online-status-delivered-text-idle, #22c55e) 18%, var(--color-panel))',
    returned: 'color-mix(in srgb, #2563eb 18%, var(--color-panel))',
    failed:
      'color-mix(in srgb, var(--online-status-failed-text-idle, #ef4444) 18%, var(--color-panel))',
    cancelled:
      'color-mix(in srgb, var(--online-status-cancelled-text-idle, #94a3b8) 18%, var(--color-panel))',
  };

  const activeLineByTab: Record<OrderStatusFilterTab, string> = {
    paid: 'var(--online-status-paid-text-idle, #f59e0b)',
    delivered: 'var(--online-status-delivered-text-idle, #22c55e)',
    returned: '#2563eb',
    failed: 'var(--online-status-failed-text-idle, #ef4444)',
    cancelled: 'var(--online-status-cancelled-text-idle, #94a3b8)',
  };

  return (
    <div
      className="inline-flex flex-wrap overflow-hidden rounded-xl border"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      {ORDER_TABS.map((tab, index) => {
        const isActive = activeTab === tab.key;
        const iconColor = statusIconColor[tab.key];
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors first:rounded-l-xl last:rounded-r-xl"
            style={{
              backgroundColor: isActive
                ? activeBackgroundByTab[tab.key]
                : panelStyle.backgroundColor,
              color: 'var(--color-title)',
              borderLeft:
                index > 0 ? '1px solid var(--color-slate-border)' : 'none',
              boxShadow: isActive
                ? `inset 0 -2px 0 ${activeLineByTab[tab.key]}`
                : 'none',
            }}
          >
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
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 10h20" />
              </svg>
            ) : null}
            {tab.key === 'delivered' ? (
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
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <path d="M16 8h4l3 3v5h-7z" />
                <circle cx="5.5" cy="18.5" r="1.5" />
                <circle cx="18.5" cy="18.5" r="1.5" />
              </svg>
            ) : null}
            {tab.key === 'returned' ? (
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
                <path d="M3 7h11a7 7 0 1 1 0 14h-2" />
                <path d="M7 3 3 7l4 4" />
              </svg>
            ) : null}
            {tab.key === 'failed' ? (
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
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="M19 6l-1 14H6L5 6" />
              </svg>
            ) : null}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
