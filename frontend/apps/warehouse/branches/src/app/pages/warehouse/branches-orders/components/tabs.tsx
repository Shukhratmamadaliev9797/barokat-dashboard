import { ORDER_TABS, type OrderStatusTab } from '../data';

type BranchesOrdersTabsProps = {
  activeTab: OrderStatusTab;
  onTabChange: (tab: OrderStatusTab) => void;
  panelStyle: Record<string, string>;
};

export function BranchesOrdersTabs({
  activeTab,
  onTabChange,
  panelStyle,
}: BranchesOrdersTabsProps) {
  const tabIconColor = (tab: OrderStatusTab) => {
    switch (tab) {
      case 'sorovlar':
        return 'var(--color-warning, #f59e0b)';
      case 'tasdiqlangan':
        return 'var(--color-success, #22c55e)';
      case 'yetkazilgan':
        return '#3b82f6';
      case 'rad-etilgan':
        return 'var(--color-danger, #ef4444)';
      case 'bekor-qilingan':
        return 'var(--color-slate-border)';
      default:
        return 'currentColor';
    }
  };

  const activeBackground = (tab: OrderStatusTab) => {
    switch (tab) {
      case 'sorovlar':
        return 'color-mix(in srgb, var(--color-warning, #f59e0b) 18%, var(--color-panel))';
      case 'tasdiqlangan':
        return 'color-mix(in srgb, var(--color-success, #22c55e) 18%, var(--color-panel))';
      case 'yetkazilgan':
        return 'color-mix(in srgb, #3b82f6 18%, var(--color-panel))';
      case 'rad-etilgan':
        return 'color-mix(in srgb, var(--color-danger, #ef4444) 18%, var(--color-panel))';
      case 'bekor-qilingan':
        return 'color-mix(in srgb, var(--color-slate-border) 18%, var(--color-panel))';
      default:
        return 'var(--color-panel)';
    }
  };

  const renderTabIcon = (tab: OrderStatusTab) => {
    switch (tab) {
      case 'sorovlar':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M12 8v4l2.5 2.5M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'tasdiqlangan':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="m5 13 4 4L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'yetkazilgan':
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
      case 'rad-etilgan':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="m15 9-6 6m0-6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        );
      case 'bekor-qilingan':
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
      default:
        return null;
    }
  };

  return (
    <div
      className="inline-flex max-w-full overflow-x-auto rounded-lg border"
      style={panelStyle}
    >
      {ORDER_TABS.map((tab, index) => {
        const isActive = activeTab === tab.key;
        const iconColor = tabIconColor(tab.key);
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
              index < ORDER_TABS.length - 1 ? 'border-r' : ''
            }`}
            style={{
              borderColor: 'var(--color-slate-border)',
              backgroundColor: isActive
                ? activeBackground(tab.key)
                : 'var(--color-panel)',
              color: 'var(--color-title)',
              boxShadow: isActive ? `inset 0 -2px 0 ${iconColor}` : 'none',
            }}
          >
            <span style={{ color: iconColor }}>{renderTabIcon(tab.key)}</span>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
