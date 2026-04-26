import type { CSSProperties } from 'react';
import type { BranchRequestStatus } from '../../../../services/branches.api';
import type { OnlineOrderRow } from '../../branches-orders/data';

export type ReadonlyFieldProps = {
  label: string;
  value: string;
  inputStyle: CSSProperties;
  className?: string;
  isEditable?: boolean;
  type?: string;
};

export type EditableOrderLine = {
  id: number;
  productCode: string;
  productName: string;
  quantity: string;
  salePrice: string;
  sourceStock?: string;
};

export type RequestStatusOption = {
  value: BranchRequestStatus;
  label: string;
};

export type VariantPrefill = {
  productCode: string;
  productName: string;
  salePrice: number;
};

export type PrefillOrderParams = {
  requestId: number | null;
  branchId: number | null;
  isCreateMode: boolean;
  currentUserLabel: string;
};

export type OrderDetailsState = {
  isCreateMode: boolean;
  isPrefillMode: boolean;
  order: OnlineOrderRow | null;
  editableItems: EditableOrderLine[];
  prefillLoading: boolean;
  prefillError: string;
  requestStatus: BranchRequestStatus;
  statusUpdating: boolean;
  statusError: string;
  orderItemsSum: number;
};
