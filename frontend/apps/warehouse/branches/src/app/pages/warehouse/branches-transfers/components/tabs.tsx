import type { TransferTab } from '../types';
import { TABS, renderTabIcon, tabActiveBackground, tabIconColor } from '../utils';

export function BranchesTransfersTabs({
  activeTab,
  panelStyle,
  onSelect,
}: {
  activeTab: TransferTab;
  panelStyle: { borderColor: string; backgroundColor: string; color: string };
  onSelect: (tab: TransferTab) => void;
}) {
  return (
    <div className="inline-flex max-w-full overflow-x-auto rounded-lg border" style={panelStyle}>
      {TABS.map((tab, index) => {
        const isActive = activeTab === tab.key;
        const iconColor = tabIconColor(tab.key);
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
              index < TABS.length - 1 ? 'border-r' : ''
            }`}
            style={{
              borderColor: 'var(--color-slate-border)',
              backgroundColor: isActive
                ? tabActiveBackground(tab.key)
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
