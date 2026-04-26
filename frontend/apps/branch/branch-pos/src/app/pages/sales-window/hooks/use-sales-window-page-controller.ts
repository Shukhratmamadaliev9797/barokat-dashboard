import { useLocation, useNavigate } from 'react-router-dom';
import {
  buildArchiveCardTitle,
  formatRecentSaleCreatedAt,
  getSaleProductsCount,
  mapArchivedSaleLines,
  normalizeSalesCurrency,
} from '../utils';
import { useSalesWindowPageState } from './use-sales-window-page-state';
import { useSalesWindowPageFlow } from './use-sales-window-page-flow';
import { useSalesWindowPageActions } from './use-sales-window-page-actions';

export function useSalesWindowPageController() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = useSalesWindowPageState();

  const flow = useSalesWindowPageFlow({
    state,
    navigate,
    locationSearch: location.search,
  });
  const actions = useSalesWindowPageActions({
    state,
    navigate,
    flow,
  });

  return {
    navigate,
    s: state,
    calc: flow.calc,
    modals: flow.modals,
    handleReturnSale: flow.handleReturnSale,
    normalizeCurrency: normalizeSalesCurrency,
    ...actions,
    buildArchiveCardTitle,
    formatRecentSaleCreatedAt,
    getSaleProductsCount,
    mapArchivedSaleLines,
  };
}

export type SalesWindowPageController = ReturnType<
  typeof useSalesWindowPageController
>;
