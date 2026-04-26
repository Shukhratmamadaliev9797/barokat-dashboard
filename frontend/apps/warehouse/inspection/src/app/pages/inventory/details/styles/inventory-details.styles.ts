export const panelStrongStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel-strong)',
  color: 'var(--color-title)',
} as const;

export const panelStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export function statusLabel(status: string) {
  if (status === 'in_progress') return 'Jarayonda';
  if (status === 'confirmed') return 'Tasdiqlangan';
  if (status === 'cancelled') return 'Bekor qilingan';
  return status;
}
