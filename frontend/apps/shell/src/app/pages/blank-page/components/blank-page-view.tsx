import { Typography } from '@frontend-nx2/ui';
import type { BlankPageProps } from '../types';

export function BlankPageView({ title, path }: BlankPageProps) {
  return (
    <section className="space-y-4">
      <Typography variant="h2" tone="white">
        {title}
      </Typography>
      <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--color-slate-border)' }}>
        <Typography variant="p" tone="muted">
          Blank page: {path}
        </Typography>
      </div>
    </section>
  );
}
