import type { BranchWarehouseTransferStatus } from '../../../../services/branches.api';
import type { TransferTab } from '../types';

export const TAB_TO_STATUS: Record<TransferTab, BranchWarehouseTransferStatus> = {
  'otkazma-qilingan': 'transferred',
  'yetkazilgan': 'delivered',
  'bekor-qilingan': 'cancelled',
};

export const TABS: Array<{ key: TransferTab; label: string }> = [
  { key: 'otkazma-qilingan', label: "O'tkazma qilingan" },
  { key: 'yetkazilgan', label: 'Yetkazilgan' },
  { key: 'bekor-qilingan', label: 'Bekor qilingan' },
];

export function normalizeTransferTab(tab: string | null): TransferTab {
  if (tab === 'otkazilgan') return 'otkazma-qilingan';
  if (tab === 'otkazma-qilingan' || tab === 'yetkazilgan' || tab === 'bekor-qilingan') {
    return tab;
  }
  return 'otkazma-qilingan';
}

export function formatCurrency(value: number): string {
  const amount = Number.isFinite(value) ? value : 0;
  return `${new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)} UZS`;
}

export function tabIconColor(tab: TransferTab): string {
  if (tab === 'otkazma-qilingan') return '#3b82f6';
  if (tab === 'yetkazilgan') return 'var(--color-success, #10b981)';
  return 'var(--color-danger, #ef4444)';
}

export function tabActiveBackground(tab: TransferTab): string {
  if (tab === 'otkazma-qilingan') {
    return 'color-mix(in srgb, #3b82f6 18%, var(--color-panel))';
  }
  if (tab === 'yetkazilgan') {
    return 'color-mix(in srgb, var(--color-success, #10b981) 18%, var(--color-panel))';
  }
  return 'color-mix(in srgb, var(--color-danger, #ef4444) 18%, var(--color-panel))';
}

export function renderTabIcon(tab: TransferTab) {
  if (tab === 'otkazma-qilingan') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <path
          d="m20 6-11 11-5-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (tab === 'yetkazilgan') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <path
          d="M3 7h11v9H3zM14 10h3l4 4v2h-7zM7 19a1 1 0 1 0 0-.01M17 19a1 1 0 1 0 0-.01"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
