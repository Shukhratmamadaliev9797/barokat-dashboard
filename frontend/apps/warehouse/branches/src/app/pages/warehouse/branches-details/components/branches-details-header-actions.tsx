import { Button } from '@frontend-nx2/ui';

type Props = {
  isDeleteCheckLoading: boolean;
  hasBranch: boolean;
  onEdit: () => void;
  onOpenAktSverka: () => void;
  onDelete: () => void;
};

export function BranchesDetailsHeaderActions({
  isDeleteCheckLoading,
  hasBranch,
  onEdit,
  onOpenAktSverka,
  onDelete,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 pt-3">
      <Button label="Tahrirlash" tone="neutralMono" size="sm" onClick={onEdit} icon={<EditIcon />} />
      <Button
        label="Akt-sverka"
        tone="neutralMono"
        size="sm"
        onClick={onOpenAktSverka}
        icon={<ListIcon />}
      />
      <Button
        label="O'chirish"
        tone="neutralMono"
        size="sm"
        disabled={isDeleteCheckLoading || !hasBranch}
        onClick={onDelete}
        icon={<DeleteIcon />}
      />
    </div>
  );
}

function EditIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
      style={{ color: 'var(--color-blue-primary)' }}
    >
      <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
      style={{ color: 'var(--color-blue-soft)' }}
    >
      <path
        d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
      style={{ color: 'var(--color-red)' }}
    >
      <path d="M3 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
