import { Button, Typography } from '@frontend-nx2/ui';

type Props = {
  isCreateOpen: boolean;
  isBranchUser: boolean;
  onToggleCreate: () => void;
};

export function BranchReplenishmentRequestsHeader({
  isCreateOpen,
  isBranchUser,
  onToggleCreate,
}: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Typography variant="h2" tone="white">
        {isCreateOpen ? "Yangi so'rov" : "So'rovlar"}
      </Typography>
      {isBranchUser ? (
        <Button
          label={isCreateOpen ? 'Orqaga' : "+ Yangi so'rov"}
          tone={isCreateOpen ? 'neutral' : 'primary'}
          size="sm"
          onClick={onToggleCreate}
        />
      ) : null}
    </div>
  );
}
