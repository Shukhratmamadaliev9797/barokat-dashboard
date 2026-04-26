import { useEffect, useRef } from 'react';
import type {
  CustomerRefundRow,
  PaymentTypeValue,
} from '../../types/customer-refunds.types';

type Params = {
  isOpen: boolean;
  editingRefundRow?: CustomerRefundRow | null;
  applyDraft: (draft: {
    paymentType: PaymentTypeValue;
    customerAmount: number;
    note: string;
  }) => void;
  resetAmounts: () => void;
  setSelectedClient: (id: number, name: string) => void;
  resetClient: () => void;
};

export function useCustomerRefundCreatePrefill({
  isOpen,
  editingRefundRow,
  applyDraft,
  resetAmounts,
  setSelectedClient,
  resetClient,
}: Params) {
  const prefillKeyRef = useRef<string>('');

  useEffect(() => {
    if (!isOpen) {
      prefillKeyRef.current = '';
      return;
    }

    const key = editingRefundRow ? `edit-${editingRefundRow.id}` : 'create';
    if (prefillKeyRef.current === key) return;
    prefillKeyRef.current = key;

    if (editingRefundRow) {
      const paymentType =
        editingRefundRow.paymentType === 'DOLLAR'
          ? 'dollar'
          : editingRefundRow.paymentType === 'KARTA'
            ? 'karta'
            : 'som';
      setSelectedClient(
        Number(editingRefundRow.clientId ?? 0),
        String(editingRefundRow.clientName ?? ''),
      );
      applyDraft({
        paymentType,
        customerAmount: Number(editingRefundRow.amount ?? 0),
        note: editingRefundRow.note ?? '',
      });
      return;
    }

    resetAmounts();
    resetClient();
  }, [applyDraft, editingRefundRow, isOpen, resetAmounts, resetClient, setSelectedClient]);
}
