import { ActionsDropdown } from '@frontend-nx2/ui';

type SupplierReturnsActionsMenuProps = {
  openMenu: { id: number; top: number; left: number };
  onClose: () => void;
  onDelete: (id: number) => void;
};

export function SupplierReturnsActionsMenu({
  openMenu,
  onClose,
  onDelete,
}: SupplierReturnsActionsMenuProps) {
  return (
    <ActionsDropdown
      isOpen
      position={{ top: openMenu.top, left: openMenu.left }}
      onClose={onClose}
      verticalAlign="center"
      items={[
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
