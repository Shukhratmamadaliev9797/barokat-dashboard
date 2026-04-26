import { Button, Card, Typography } from '@frontend-nx2/ui';

type SimplePlaceholderPageProps = {
  title: string;
  description: string;
};

export function SimplePlaceholderPage({
  title,
  description,
}: SimplePlaceholderPageProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Typography variant="h2" tone="white">
          {title}
        </Typography>
        <Button label="Yangi qo'shish" tone="primary" size="sm" disabled />
      </div>

      <Card
        className="p-5"
        style={{
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <Typography variant="label" tone="title">
          {title}
        </Typography>
        <Typography variant="caption" tone="muted" className="mt-2 block">
          {description}
        </Typography>
      </Card>
    </section>
  );
}
