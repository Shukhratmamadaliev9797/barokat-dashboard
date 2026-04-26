import { useMemo } from 'react';
import { ACTIONS } from '../constants';

type Params = {
  isSavingSale: boolean;
  isArchiveActionLoading: boolean;
  isReturnMode: boolean;
};

export function useSalesWindowActionGroups({
  isSavingSale,
  isArchiveActionLoading,
  isReturnMode,
}: Params) {
  const paymentActionKeys = useMemo(() => new Set(['check', 'no-check', 'cash']), []);
  const returnModeDisabledActions = useMemo(
    () =>
      new Set([
        'customer',
        'discount',
        'supplier-payment',
        'customer-payment',
        'currency',
        'archive',
        'unarchive',
        'wholesale-price',
        'terminal',
        'check',
        'no-check',
        'cash',
      ]),
    [],
  );

  const isActionDisabled = (actionKey: string) =>
    isSavingSale ||
    isArchiveActionLoading ||
    (isReturnMode && returnModeDisabledActions.has(actionKey));

  const scrollActions = ACTIONS.filter((action) => action.key !== 'finish');
  const mainActions = scrollActions.filter((action) => !paymentActionKeys.has(action.key));
  const paymentActions = scrollActions.filter((action) => paymentActionKeys.has(action.key));
  const finishActionLabel =
    ACTIONS.find((action) => action.key === 'finish')?.label ?? 'Savdoni tugatish';

  return {
    isActionDisabled,
    mainActions,
    paymentActions,
    finishActionLabel,
  };
}
