import type {
  SupplierItem,
  SupplierPaymentListItem,
} from '../../suppliers/services/suppliers.api';
import { SupplierPaymentCreateModal } from './create-modal';

type Props = {
  isOpen: boolean;
  apiBase: string;
  suppliers: SupplierItem[];
  currentUser?: unknown;
  presetSupplierId?: number;
  lockSupplier?: boolean;
  editingPaymentRow?: SupplierPaymentListItem | null;
  onClose: () => void;
  onCreated: (item: SupplierPaymentListItem) => void;
};

export function SupplierIncomingPaymentCreateModal(props: Props) {
  return (
    <SupplierPaymentCreateModal
      {...props}
      modalTitleKey="app.suppliers.paymentPage.modalTitle"
      textKeyPrefix="app.suppliers.paymentPage"
      transactionDirection="DEBIT"
    />
  );
}

