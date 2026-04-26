import { Typography } from '@frontend-nx2/ui';

type BranchesOrderDetailsStateMessagesProps = {
  prefillLoading: boolean;
  prefillError: string;
  statusError: string;
};

export function BranchesOrderDetailsStateMessages({
  prefillLoading,
  prefillError,
  statusError,
}: BranchesOrderDetailsStateMessagesProps) {
  return (
    <>
      {prefillLoading ? (
        <Typography variant="caption" tone="muted">
          Buyurtma ma&apos;lumotlari yuklanmoqda...
        </Typography>
      ) : null}
      {prefillError ? (
        <Typography variant="caption" tone="warning">
          {prefillError}
        </Typography>
      ) : null}
      {statusError ? (
        <Typography variant="caption" tone="warning">
          {statusError}
        </Typography>
      ) : null}
    </>
  );
}
