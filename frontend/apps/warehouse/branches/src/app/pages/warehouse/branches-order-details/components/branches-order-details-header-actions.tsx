import { BackButton, IconOutlineButton } from '@frontend-nx2/ui';

type BranchesOrderDetailsHeaderActionsProps = {
  requestStatus: string;
  statusUpdating: boolean;
  requestId?: number;
  onApprove: () => void;
  onReject: () => void;
  onEdit: (requestId: number) => void;
  onBack: () => void;
  showBack?: boolean;
};

export function BranchesOrderDetailsHeaderActions({
  requestStatus,
  statusUpdating,
  requestId,
  onApprove,
  onReject,
  onEdit,
  onBack,
  showBack = true,
}: BranchesOrderDetailsHeaderActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {(requestStatus === 'submitted' || requestStatus === 'approved') && requestId ? (
        <IconOutlineButton
          label="Tahrirlash"
          size="sm"
          icon={<EditActionIcon size={16} />}
          iconColor="var(--color-cyan)"
          onClick={() => onEdit(requestId)}
        />
      ) : null}

      {requestStatus === 'submitted' ? (
        <IconOutlineButton
          label="Tasdiqlash"
          size="sm"
          icon={<ApproveActionIcon size={16} />}
          iconColor="var(--color-green)"
          disabled={statusUpdating}
          onClick={onApprove}
        />
      ) : null}

      {requestStatus === 'submitted' || requestStatus === 'approved' ? (
        <IconOutlineButton
          label={requestStatus === 'approved' ? 'Bekor qilish' : 'Rad etish'}
          size="sm"
          icon={<RejectActionIcon size={16} />}
          iconColor="var(--color-red)"
          disabled={statusUpdating}
          onClick={onReject}
        />
      ) : null}

      {showBack ? <BackButton onClick={onBack} /> : null}
    </div>
  );
}

function EditActionIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m18 2 4 4-12 12-4 1 1-4L18 2Z" />
      <path d="M14 6l4 4" />
    </svg>
  );
}

function ApproveActionIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function RejectActionIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
