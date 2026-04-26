import type {
  SupplierOption,
  SupplierReturnListItem,
} from '../services/supplier-returns.api';

export type SupplierReturnStatusLabel =
  | 'Yangi'
  | 'Tasdiqlangan'
  | 'Bekor qilingan';

export type SupplierReturnRow = {
  id: number;
  supplierId: number;
  docNo: string;
  date: string;
  returnDateValue: string;
  supplier: string;
  supplierPhone: string;
  paymentType: string;
  quantity: number;
  total: number;
  status: SupplierReturnStatusLabel;
};

export type SupplierReturnsPageController = {
  isLoading: boolean;
  loadError: string | null;
  supplierSearch: string;
  setSupplierSearch: (value: string) => void;
  paymentType: string;
  setPaymentType: (value: string) => void;
  dateFrom: string;
  setDateFrom: (value: string) => void;
  dateTo: string;
  setDateTo: (value: string) => void;
  rows: SupplierReturnRow[];
  returnsPath: string;
  suppliersPath: string;
  navigate: (path: string) => void;
  resetFilters: () => void;
  requestDelete: (id: number) => void;
  deleteTargetId: number | null;
  setDeleteTargetId: (value: number | null) => void;
  isDeleting: boolean;
  deleteReturn: () => Promise<void>;
  items: SupplierReturnListItem[];
  suppliers: SupplierOption[];
  quantityById: Record<number, number>;
  retryLoad: () => Promise<void>;
};
