import { useState, type Dispatch, type SetStateAction } from 'react';
import { updateBranchReplenishmentRequestStatus, type BranchRequestStatus } from '../../../../services/branches.api';
import { requestStatusLabel, requestStatusToOrderTab } from '../constants';
import type { OnlineOrderRow } from '../../branches-orders/data';

type UseOrderDetailsStatusUpdaterParams = {
  activeRequestId: number | null;
  requestStatus: BranchRequestStatus;
  setRequestStatus: Dispatch<SetStateAction<BranchRequestStatus>>;
  setPrefillOrder: Dispatch<SetStateAction<OnlineOrderRow | null>>;
};

export function useOrderDetailsStatusUpdater({
  activeRequestId,
  requestStatus,
  setRequestStatus,
  setPrefillOrder,
}: UseOrderDetailsStatusUpdaterParams) {
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [statusError, setStatusError] = useState('');

  const updateStatus = async (next: BranchRequestStatus) => {
    if (!activeRequestId) return false;
    const previous = requestStatus;
    setStatusError('');
    setRequestStatus(next);
    setPrefillOrder((prev) =>
      prev
        ? {
            ...prev,
            status: requestStatusToOrderTab(next),
            orderType: requestStatusLabel(next),
          }
        : prev,
    );

    if (next === previous) return true;

    setStatusUpdating(true);
    try {
      const updated = await updateBranchReplenishmentRequestStatus(activeRequestId, next);
      const syncedStatus = updated?.status ?? next;
      setRequestStatus(syncedStatus);
      setPrefillOrder((prev) =>
        prev
          ? {
              ...prev,
              status: requestStatusToOrderTab(syncedStatus),
              orderType: requestStatusLabel(syncedStatus),
            }
          : prev,
      );
      return true;
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : "So'rov statusini yangilab bo'lmadi",
      );
      setRequestStatus(previous);
      return false;
    } finally {
      setStatusUpdating(false);
    }
  };

  return {
    statusUpdating,
    statusError,
    setStatusError,
    setStatusUpdating,
    updateStatus,
  };
}
