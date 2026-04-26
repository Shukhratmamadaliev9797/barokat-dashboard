import type { InfoModalStatus } from '../types/inventory-audit.types';

type Props = {
  status: InfoModalStatus;
};

export function InventoryAuditStatusIcon({ status }: Props) {
  if (status === 'success') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M20 7L9 18l-5-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (status === 'warning') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M12 9v4M12 17h.01M10.29 3.86l-8 14A1 1 0 0 0 3.15 19h17.7a1 1 0 0 0 .86-1.5l-8-14a1 1 0 0 0-1.72 0Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (status === 'danger') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M12 8v5m0 4h.01M10.29 3.86l-8 14A1 1 0 0 0 3.15 19h17.7a1 1 0 0 0 .86-1.5l-8-14a1 1 0 0 0-1.72 0Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 16v-4M12 8h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
