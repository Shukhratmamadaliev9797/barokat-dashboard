import { Card, Typography } from '@frontend-nx2/ui';

export function NxWelcome() {
  return (
    <Card
      className="p-6"
      style={{
        backgroundColor: 'var(--color-panel-strong)',
        borderColor: 'var(--color-slate-border)',
      }}
    >
      <Typography variant="h3" tone="white">
        Branches App
      </Typography>
      <Typography variant="p" tone="muted">
        Dashboard sahifasi hozircha bo'sh.
      </Typography>
    </Card>
  );
}

export default NxWelcome;
