import { Typography } from '@frontend-nx2/ui';

export function BranchesTransferDetailsStatusAndError({
  error,
}: {
  error: string;
}) {
  return (
    <>
      {error ? (
        <Typography variant="caption" tone="warning">
          {error}
        </Typography>
      ) : null}
    </>
  );
}
