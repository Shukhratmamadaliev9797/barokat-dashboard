import type { BranchRequestStatus } from '../../../services/branches.api';
import type { OrderStatusTab } from './data';

export type RequestOrderType = 'branch_request' | 'warehouse_direct_sale';

export type RequestOrderRow = {
  requestId: number;
  branchId: number;
  documentNumber: string;
  createdAt: string;
  customer: string;
  requestType: RequestOrderType;
  requestTypeLabel: string;
  productTypesCount: number;
  totalQuantity: number;
  totalAmount: number;
  region: string;
  district: string;
};

export type StatusConfirmTarget = {
  row: RequestOrderRow;
  nextStatus: BranchRequestStatus;
  status: 'info' | 'warning' | 'danger' | 'success';
  title: string;
  message: string;
  confirmLabel: string;
  loadingLabel: string;
};

export const TAB_TO_REQUEST_STATUS: Record<
  OrderStatusTab,
  BranchRequestStatus
> = {
  sorovlar: 'submitted',
  tasdiqlangan: 'approved',
  yetkazilgan: 'delivered',
  'rad-etilgan': 'rejected',
  'bekor-qilingan': 'cancelled',
};
