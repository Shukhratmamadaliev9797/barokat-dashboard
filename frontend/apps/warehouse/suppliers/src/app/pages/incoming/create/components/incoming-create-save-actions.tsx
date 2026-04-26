import { DeleteIcon, EditIcon, IconOutlineButton } from '@frontend-nx2/ui';

type IncomingCreateSaveActionsProps = {
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
};

export function IncomingCreateSaveActions({
  isSaving,
  onCancel,
  onSave,
}: IncomingCreateSaveActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <IconOutlineButton
        type="button"
        label="Bekor qilish"
        size="sm"
        icon={<DeleteIcon size={16} />}
        iconColor="var(--color-red)"
        disabled={isSaving}
        onClick={onCancel}
      />
      <IconOutlineButton
        type="button"
        label={isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
        size="sm"
        icon={<EditIcon size={16} />}
        iconColor="var(--color-cyan-accent)"
        disabled={isSaving}
        onClick={onSave}
      />
    </div>
  );
}
