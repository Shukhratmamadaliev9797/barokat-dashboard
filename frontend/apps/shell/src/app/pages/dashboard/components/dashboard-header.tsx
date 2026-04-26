import { Typography } from '@frontend-nx2/ui';

export function DashboardHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <Typography variant="h2" tone="white">
          Dashboard
        </Typography>
      </div>
    </div>
  );
}
