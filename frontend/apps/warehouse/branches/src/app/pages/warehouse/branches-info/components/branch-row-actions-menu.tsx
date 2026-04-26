import { ThreeDotsDropdown } from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';

type Props = {
  row: BranchItem;
  onEdit: (row: BranchItem) => void;
  onOpenAktSverka: (row: BranchItem) => void;
  onDelete: (row: BranchItem) => void;
};

export function BranchRowActionsMenu({
  row,
  onEdit,
  onOpenAktSverka,
  onDelete,
}: Props) {
  return (
    <ThreeDotsDropdown
      triggerAriaLabel="branch-row-actions"
      triggerClassName="h-8 w-8 rounded-md"
      items={[
        {
          key: 'edit',
          label: 'Tahrirlash',
          icon: <EditIcon />,
          onClick: () => onEdit(row),
        },
        {
          key: 'akt-sverka',
          label: 'Akt-sverka',
          icon: <ListIcon />,
          onClick: () => onOpenAktSverka(row),
        },
        {
          key: 'delete',
          label: "O'chirish",
          tone: 'danger',
          icon: <DeleteIcon />,
          onClick: () => onDelete(row),
        },
      ]}
    />
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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
