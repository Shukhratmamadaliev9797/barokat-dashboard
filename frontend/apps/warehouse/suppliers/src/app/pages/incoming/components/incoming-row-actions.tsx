import { Typography } from '@frontend-nx2/ui';

type OpenMenu = {
  id: number;
  top: number;
  left: number;
} | null;

type IncomingRowActionsProps = {
  menu: OpenMenu;
  onClose: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function IncomingRowActions({
  menu,
  onClose,
  onEdit,
  onDelete,
}: IncomingRowActionsProps) {
  if (!menu) return null;

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-[110] cursor-default"
        onClick={onClose}
        aria-label="close-actions-menu"
      />
      <div
        className="fixed z-[120] min-w-36 rounded-lg border p-1 shadow-xl"
        style={{
          top: menu.top,
          left: menu.left,
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <button
          type="button"
          className="flex w-full rounded-md px-3 py-2 text-left transition-colors hover:brightness-110"
          onClick={() => onEdit(menu.id)}
        >
          <Typography as="span" variant="caption" tone="title">
            Tahrirlash
          </Typography>
        </button>
        <button
          type="button"
          className="flex w-full rounded-md px-3 py-2 text-left transition-colors hover:brightness-110"
          onClick={() => onDelete(menu.id)}
        >
          <Typography as="span" variant="caption" tone="title">
            O'chirish
          </Typography>
        </button>
      </div>
    </>
  );
}
