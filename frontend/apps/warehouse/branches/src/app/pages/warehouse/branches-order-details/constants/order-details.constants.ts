import type { BranchRequestStatus } from '../../../../services/branches.api';
import type { OnlineOrderRow } from '../../branches-orders/data';
import type { RequestStatusOption } from '../types';

export const ORDER_TYPE_OPTIONS = ['yangi', 'tekshirilgan', 'sotilgan'] as const;

export const REQUEST_STATUS_OPTIONS: RequestStatusOption[] = [
  { value: 'submitted', label: 'Yangi' },
  { value: 'approved', label: 'Tekshirilgan' },
  { value: 'delivered', label: 'Yetkazilgan' },
  { value: 'rejected', label: 'Bekor qilingan' },
];

export function requestStatusLabel(status: BranchRequestStatus): string {
  return REQUEST_STATUS_OPTIONS.find((item) => item.value === status)?.label ?? status;
}

export function requestStatusToOrderTab(
  status: BranchRequestStatus,
): OnlineOrderRow['status'] {
  switch (status) {
    case 'submitted':
      return 'sorovlar';
    case 'approved':
      return 'tasdiqlangan';
    case 'delivered':
    case 'fulfilled':
      return 'yetkazilgan';
    case 'rejected':
      return 'rad-etilgan';
    case 'cancelled':
      return 'bekor-qilingan';
    default:
      return 'sorovlar';
  }
}
