import { ActionsDropdown } from '@frontend-nx2/ui';

type SuppliersActionsMenuProps = {
  openMenu: { id: number; top: number; left: number };
  onClose: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function SuppliersActionsMenu({
  openMenu,
  onClose,
  onEdit,
  onDelete,
}: SuppliersActionsMenuProps) {
  return (
    <ActionsDropdown
      isOpen={true}
      position={{ top: openMenu.top, left: openMenu.left }}
      onClose={onClose}
      verticalAlign="center"
      items={[
        {
          key: 'edit',
          label: 'Tahrirlash',
          onClick: () => onEdit(openMenu.id),
        },
        {
          key: 'delete',
          label: "O'chirish",
          tone: 'danger',
          onClick: () => onDelete(openMenu.id),
        },
      ]}
    />
  );
}
