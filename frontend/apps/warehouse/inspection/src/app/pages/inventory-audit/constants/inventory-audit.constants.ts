import type { InfoModalPalette, InfoModalStatus } from '../types/inventory-audit.types';

export const STATUS_CONFIG: Record<InfoModalStatus, InfoModalPalette> = {
  info: {
    iconBg: 'rgba(6, 182, 212, 0.16)',
    iconColor: 'var(--color-accent)',
    borderColor: 'var(--color-accent)',
    buttonTone: 'primary',
  },
  success: {
    iconBg: 'rgba(16, 185, 129, 0.16)',
    iconColor: '#10b981',
    borderColor: '#10b981',
    buttonTone: 'accent',
  },
  warning: {
    iconBg: 'rgba(245, 158, 11, 0.16)',
    iconColor: '#f59e0b',
    borderColor: '#f59e0b',
    buttonTone: 'neutralMono',
  },
  danger: {
    iconBg: 'rgba(239, 68, 68, 0.16)',
    iconColor: '#ef4444',
    borderColor: '#ef4444',
    buttonTone: 'danger',
  },
};
