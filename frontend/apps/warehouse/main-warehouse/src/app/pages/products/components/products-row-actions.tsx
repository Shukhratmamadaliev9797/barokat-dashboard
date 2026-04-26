import { ThreeDotsDropdown } from '@frontend-nx2/ui';
import type { InventoryListRow } from '../../books/services/inventory-data.api';

type Props = {
  row: InventoryListRow;
  editLabel: string;
  hardDeleteLabel: string;
  onEdit: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onHardDelete: (id: number) => void;
};

export function ProductsRowActions({
  row,
  editLabel,
  hardDeleteLabel,
  onEdit,
  onOpenAktSverka,
  onHardDelete,
}: Props) {
  return (
    <ThreeDotsDropdown
      triggerAriaLabel="row-actions"
      triggerClassName="h-8 w-8 rounded-md"
      items={[
        {
          key: 'edit',
          label: editLabel,
          icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M12 20h9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ),
          onClick: () => onEdit(row.id),
        },
        {
          key: 'akt-sverka',
          label: 'Akt-sverka',
          icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16l4-2 4 2 4-2 4 2V8z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 9h8M10 13h8M10 17h8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ),
          onClick: () => onOpenAktSverka(row.id),
        },
        {
          key: 'hard-delete',
          label: hardDeleteLabel,
          tone: 'danger',
          icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M3 6h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 6V4h8v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19 6l-1 14H6L5 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 11v6M14 11v6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ),
          onClick: () => onHardDelete(row.id),
        },
      ]}
    />
  );
}
