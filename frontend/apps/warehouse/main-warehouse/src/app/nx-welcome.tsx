import { Typography } from '@frontend-nx2/ui';

export function NxWelcome({ title }: { title: string }) {
  return (
    <section className="p-6">
      <Typography variant="h2" tone="white">
        {title}
      </Typography>
    </section>
  );
}
