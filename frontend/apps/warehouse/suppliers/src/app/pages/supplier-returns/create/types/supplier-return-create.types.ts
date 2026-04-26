import type { SupplierSearchItem } from '@frontend-nx2/ui';
import type { ProductSearchItem, SupplierOption } from '../../services/supplier-returns.api';

export type ReturnLine = {
  id: number;
  productId?: number;
  product: string;
  unit: string;
  stock: number;
  batch: string;
  packCount: string;
  qty: string;
  price: string;
};

export type SupplierReturnPaymentType = "So'm" | 'Dollar' | 'Karta';

export type SupplierReturnCreateController = {
  isEditMode: boolean;
  isSaving: boolean;
  loadingInitial: boolean;
  loadError: string | null;
  suppliersPath: string;
  returnsPath: string;
  paymentType: SupplierReturnPaymentType;
  setPaymentType: (value: SupplierReturnPaymentType) => void;
  lines: ReturnLine[];
  totalQty: number;
  total: number;
  addLine: () => void;
  removeLine: (id: number) => void;
  updateLine: (id: number, patch: Partial<ReturnLine>) => void;
  save: () => void;
  openSearch: (lineId: number) => void;
  searchOpen: boolean;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  searchMode: 'name' | 'barcode';
  setSearchMode: (mode: 'name' | 'barcode') => void;
  searchStatus: 'idle' | 'loading' | 'success' | 'error';
  searchItems: ProductSearchItem[];
  onSelectProduct: (item: ProductSearchItem) => void;
  setSearchOpen: (open: boolean) => void;
  supplierSearchOpen: boolean;
  supplierSearchQuery: string;
  setSupplierSearchQuery: (value: string) => void;
  supplierSearchMode: 'name' | 'phone';
  setSupplierSearchMode: (value: 'name' | 'phone') => void;
  filteredSupplierItems: SupplierSearchItem[];
  selectedSupplierId: string;
  selectedSupplierName: string;
  openSupplierSearch: () => void;
  onSelectSupplier: (item: SupplierSearchItem) => void;
  currentUserName: string;
  retryLoad: () => Promise<void>;
};

export type SupplierReturnCreatePageProps = {
  controller: SupplierReturnCreateController;
};

export type SupplierReturnPagePaths = {
  suppliersPath: string;
  returnsPath: string;
};

export type SupplierReturnLoadersResult = {
  suppliers: SupplierOption[];
  selectedSupplierId: string;
  lines: ReturnLine[];
  paymentType: SupplierReturnPaymentType;
};
