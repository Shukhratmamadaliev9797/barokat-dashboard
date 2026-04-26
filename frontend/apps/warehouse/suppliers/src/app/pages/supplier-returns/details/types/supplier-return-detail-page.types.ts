import type { SupplierReturnDetail, SupplierOption } from '../../services/supplier-returns.api';
import type { InfoListTableColumn } from '@frontend-nx2/ui';

export type SupplierReturnDetailController = {
  loading: boolean;
  loadError: string | null;
  detail: SupplierReturnDetail | null;
  suppliers: SupplierOption[];
  supplierName: string;
  lineColumns: InfoListTableColumn<SupplierReturnDetail['lines'][number]>[];
  suppliersPath: string;
  returnsPath: string;
  navigate: (path: string) => void;
  showDeleteConfirm: boolean;
  setShowDeleteConfirm: (value: boolean) => void;
  deleting: boolean;
  requestDelete: () => void;
  confirmDelete: () => Promise<void>;
  retryLoad: () => Promise<void>;
};
