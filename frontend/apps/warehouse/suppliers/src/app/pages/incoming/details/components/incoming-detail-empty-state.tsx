import { Button, Typography } from '@frontend-nx2/ui';

type IncomingDetailEmptyStateProps = {
  onBack: () => void;
};

export function IncomingDetailEmptyState({
  onBack,
}: IncomingDetailEmptyStateProps) {
  return (
    <section className="space-y-3">
      <Typography variant="h4" tone="white">
        Kirim topilmadi
      </Typography>
      <Button
        label="Orqaga"
        tone="neutral"
        size="sm"
        onClick={onBack}
      />
    </section>
  );
}

