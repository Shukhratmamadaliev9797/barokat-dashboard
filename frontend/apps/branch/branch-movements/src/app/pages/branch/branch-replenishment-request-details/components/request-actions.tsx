import { IconOutlineButton } from '@frontend-nx2/ui';
import type { ReplenishmentRequestResponse } from '../types';

type RequestActionsProps = {
  request: ReplenishmentRequestResponse;
  submitting: boolean;
  onProcessRequest: (next: 'rejected' | 'fulfilled') => Promise<boolean>;
};

export function RequestActions({
  request,
  submitting,
  onProcessRequest,
}: RequestActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 pt-3">
      {request.status === 'submitted' ? (
        <IconOutlineButton
          size="sm"
          label={submitting ? 'Yangilanmoqda...' : 'Bekor qilish'}
          icon={<RejectActionIcon size={16} />}
          iconColor="var(--color-red)"
          onClick={() => {
            void onProcessRequest('rejected');
          }}
          disabled={submitting}
        />
      ) : null}

      {request.status === 'approved' ? (
        <IconOutlineButton
          size="sm"
          label={submitting ? 'Yangilanmoqda...' : 'Buyurtma qabul qilindi'}
          icon={<ApproveActionIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={() => {
            void onProcessRequest('fulfilled');
          }}
          disabled={submitting}
        />
      ) : null}
    </div>
  );
}

function ApproveActionIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function RejectActionIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
