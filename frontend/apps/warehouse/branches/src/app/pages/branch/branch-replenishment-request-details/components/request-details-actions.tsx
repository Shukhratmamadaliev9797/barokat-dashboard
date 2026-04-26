import { Button } from '@frontend-nx2/ui';
import type { ReplenishmentRequestResponse } from '../types';

type Props = {
  status: ReplenishmentRequestResponse['status'];
  submitting: boolean;
  onProcess: (next: 'rejected' | 'delivered') => Promise<void>;
};

export function BranchReplenishmentRequestDetailsActions({
  status,
  submitting,
  onProcess,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      {status === 'submitted' ? (
        <Button
          type="button"
          tone="neutral"
          size="sm"
          label={submitting ? 'Yangilanmoqda...' : 'Buyurtmani bekor qilish'}
          onClick={() => void onProcess('rejected')}
          disabled={submitting}
        />
      ) : null}

      {status === 'approved' ? (
        <Button
          type="button"
          tone="primary"
          size="sm"
          label={submitting ? 'Yangilanmoqda...' : 'Buyurtma qabul qilindi'}
          onClick={() => void onProcess('delivered')}
          disabled={submitting}
        />
      ) : null}
    </div>
  );
}
