import type { TypographyProps } from '@frontend-nx2/ui';

export const panelStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export const panelStrongStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel-strong)',
  color: 'var(--color-title)',
} as const;

export const overlayStyle = {
  backgroundColor: 'var(--color-black-medium)',
} as const;

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

type ExtraRequestStatus = 'new' | 'read' | 'closed';

type StatusView = {
  label: string;
  tone: Extract<TypographyProps['tone'], 'warning' | 'muted' | 'success'>;
};

export function statusView(status: ExtraRequestStatus): StatusView {
  if (status === 'closed') return { label: 'Yopilgan', tone: 'warning' };
  if (status === 'read') return { label: "Ko'rilgan", tone: 'muted' };
  return { label: 'Yangi', tone: 'success' };
}
