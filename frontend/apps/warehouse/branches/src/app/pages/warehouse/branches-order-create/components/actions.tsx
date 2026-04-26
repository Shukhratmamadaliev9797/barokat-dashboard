import { DeleteIcon, EditIcon, IconOutlineButton } from '@frontend-nx2/ui';

type BranchesOrderCreateActionsProps = {
  submitting: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  submitLabel?: string;
};

export function BranchesOrderCreateActions({
  submitting,
  onCancel,
  onSubmit,
  submitLabel = "O'tkazish va tasdiqlash",
}: BranchesOrderCreateActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <IconOutlineButton
        type="button"
        size="sm"
        label="Bekor qilish"
        icon={<DeleteIcon size={16} />}
        iconColor="var(--color-red)"
        onClick={onCancel}
        disabled={submitting}
      />
      <IconOutlineButton
        type="button"
        size="sm"
        label={submitting ? 'Saqlanmoqda...' : submitLabel}
        icon={<EditIcon size={16} />}
        iconColor="var(--color-cyan-accent)"
        onClick={onSubmit}
        disabled={submitting}
      />
    </div>
  );
}
