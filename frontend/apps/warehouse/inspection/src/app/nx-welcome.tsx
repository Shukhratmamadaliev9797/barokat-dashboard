import { Typography } from '@frontend-nx2/ui';

export function NxWelcome({ title }: { title: string }) {
  return (
    <div
      className="rounded-xl border p-6"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel-strong)',
      }}
    >
      <Typography variant="h3" tone="white">
        {title}
      </Typography>
      <Typography variant="p" tone="muted">
        Documents microservice ishga tushdi.
      </Typography>
    </div>
  );
}

export default NxWelcome;
