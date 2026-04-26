import { IconOutlineButton } from '@frontend-nx2/ui';

type IncomingDetailActionsProps = {
  onOpenSupplier: () => void;
  onOpenActSverka: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export function IncomingDetailActions({
  onOpenSupplier,
  onOpenActSverka,
  onEdit,
  onDelete,
}: IncomingDetailActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <IconOutlineButton
        label="Ta'minotchi"
        size="sm"
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
            style={{ color: 'var(--color-green)' }}
          >
            <path
              d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="9"
              cy="7"
              r="3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 20v-2a4 4 0 0 0-3-3.87"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 3.13a4 4 0 0 1 0 7.75"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        iconColor="var(--color-green)"
        onClick={onOpenSupplier}
      />
      <IconOutlineButton
        label="Akt-sverka"
        size="sm"
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
            style={{ color: 'var(--color-primary)' }}
          >
            <path
              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 2v6h6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 13h8M8 17h8M8 9h2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        iconColor="var(--color-primary)"
        onClick={onOpenActSverka}
      />
      <IconOutlineButton
        label="Tahrirlash"
        size="sm"
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
            style={{ color: 'var(--color-primary)' }}
          >
            <path
              d="M12 20h9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="m16.5 3.5 4 4L7 21H3v-4z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        iconColor="var(--color-cyan-accent)"
        onClick={onEdit}
      />
      <IconOutlineButton
        label="O'chirish"
        size="sm"
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
            style={{ color: 'var(--color-danger, #ef4444)' }}
          >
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
          </svg>
        }
        iconColor="var(--color-danger, #ef4444)"
        onClick={onDelete}
      />
    </div>
  );
}
