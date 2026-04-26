import { BackButton, PageHeader, StatusBadge } from '@frontend-nx2/ui';
import type { ReplenishmentRequestResponse } from '../types';
import { formatRequestStatus } from '../utils';

type RequestHeaderProps = {
  request: ReplenishmentRequestResponse | null;
  onBack: () => void;
};

export function RequestHeader({ request, onBack }: RequestHeaderProps) {
  return (
    <PageHeader
      title="So'rov tafsilotlari"
      titleBadge={
        request ? (
          <StatusBadge
            status={request.status}
            label={formatRequestStatus(request.status)}
          />
        ) : undefined
      }
      description={`Buyurtma raqami: ${request?.requestNumber || '-'}`}
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M4 5h16M4 12h16M4 19h10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={<BackButton onClick={onBack} />}
    />
  );
}
