import type { ReactNode } from 'react';
import type { ActionCardProps } from './action-card.types';

const iconProps = {
  width: '18',
  height: '18',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function icon(children: ReactNode) {
  return <svg {...iconProps}>{children}</svg>;
}

export function ActionIcon({ type = 'default' }: { type?: ActionCardProps['icon'] }) {
  if (type === 'salesman') return icon(<><circle cx="12" cy="7" r="4" /><path d="M5.5 21a6.5 6.5 0 0 1 13 0" /></>);
  if (type === 'customer') return icon(<><circle cx="9" cy="7" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M18 8h4" /><path d="M20 6v4" /></>);
  if (type === 'discount') return icon(<><circle cx="12" cy="12" r="9" /><path d="M9 9h.01" /><path d="M15 15h.01" /><path d="M8 16l8-8" /></>);
  if (type === 'currency' || type === 'usd') return icon(<><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" /></>);
  if (type === 'uzs') return icon(<><path d="M6 7h12" /><path d="M6 17h12" /><path d="M12 4v16" /></>);
  if (type === 'wholesale') return icon(<><rect x="3" y="4" width="8" height="7" rx="1" /><rect x="13" y="4" width="8" height="7" rx="1" /><rect x="8" y="13" width="8" height="7" rx="1" /></>);
  if (type === 'check') return icon(<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" /><path d="M8 8h8" /><path d="M8 12h8" /></>);
  if (type === 'noCheck') return icon(<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" /><path d="M4 4l16 16" /></>);
  if (type === 'clear') return icon(<><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></>);
  if (type === 'cash') return icon(<><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></>);
  if (type === 'terminal') return icon(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8" /><path d="M8 11h8" /><path d="M12 17h.01" /></>);
  if (type === 'archive') return icon(<><rect x="3" y="4" width="18" height="4" rx="1" /><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" /><path d="M12 11v5" /><path d="M10 14l2 2 2-2" /></>);
  if (type === 'unarchive') return icon(<><rect x="3" y="4" width="18" height="4" rx="1" /><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" /><path d="M12 16v-5" /><path d="M10 13l2-2 2 2" /></>);
  if (type === 'history') return icon(<><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /><path d="M12 7v5l3 2" /></>);
  if (type === 'return') return icon(<><path d="M9 14L4 9l5-5" /><path d="M20 20v-4a7 7 0 0 0-7-7H4" /></>);
  return <span>◻</span>;
}
