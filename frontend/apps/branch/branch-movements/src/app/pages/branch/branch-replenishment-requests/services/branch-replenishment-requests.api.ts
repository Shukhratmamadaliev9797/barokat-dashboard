import { gatewayApiBase } from '../utils';

export function getBranchReplenishmentRequestsUrl() {
  return `${gatewayApiBase()}/branch/replenishment-requests`;
}

export function getBranchReplenishmentRejectUrl(requestId: number) {
  return `${gatewayApiBase()}/branch/replenishment-requests/${requestId}/reject`;
}
