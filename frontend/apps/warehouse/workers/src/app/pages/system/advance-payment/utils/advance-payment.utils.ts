export const advancePaymentInputStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export function formatMoney(value: number): string {
  return Number(value || 0).toLocaleString('ru-RU');
}

export function resolveUserMonthlySalary(user: unknown): number {
  const row = user as Record<string, unknown> | null;
  const direct = Number(row?.monthlySalary ?? row?.salary ?? 0);
  if (Number.isFinite(direct) && direct > 0) return direct;
  return 0;
}

