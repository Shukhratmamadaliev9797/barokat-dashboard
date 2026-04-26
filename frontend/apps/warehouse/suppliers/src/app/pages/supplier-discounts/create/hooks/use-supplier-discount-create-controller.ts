import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import {
  createSupplierDiscount,
  fetchIncomingLines,
  updateSupplierDiscount,
} from '../../services/supplier-discounts.api';
import { resolveErrorMessage } from '../utils';
import { useSupplierDiscountCreateData } from './use-supplier-discount-create-data';
import { useSupplierDiscountCreateDerived } from './use-supplier-discount-create-derived';

export function useSupplierDiscountCreateController() {
  const data = useSupplierDiscountCreateData();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const derived = useSupplierDiscountCreateDerived({
    suppliers: data.suppliers,
    supplierId: data.supplierId,
    supplierQuery: data.supplierQuery,
    supplierSearchMode: data.supplierSearchMode,
    incomingOptions: data.incomingOptions,
    incomingId: data.incomingId,
    incomingQuery: data.incomingQuery,
    incomingDateFilter: data.incomingDateFilter,
    discountPercent: data.discountPercent,
    leftLines: data.leftLines,
    currentUser,
  });

  const onSave = useCallback(() => {
    if (!data.supplierId || !data.incomingId || data.leftLines.length === 0) {
      data.toast.error("Ta'minotchi va kirim tanlang");
      return;
    }

    const payload = {
      supplierId: Number(data.supplierId),
      purchaseReceiptId: Number(data.incomingId),
      discountPercent: derived.discountPercentValue,
      warehouseName: 'Asosiy ombor',
      discountDate: new Date().toISOString(),
      lines: derived.rightLines.map((line) => ({
        bookVariantId: line.bookVariantId,
        productName: line.title,
        unit: line.unit,
        quantity: line.quantity,
        oldPrice: line.oldPrice,
        newPrice: line.newPrice,
      })),
    };

    const savePromise = data.isEditMode
      ? updateSupplierDiscount(data.editingId, payload)
      : createSupplierDiscount(payload);

    void savePromise
      .then((result) => {
        if (!result.success) {
          data.toast.error(
            result.message ||
              (data.isEditMode ? 'Chegirma yangilanmadi' : 'Chegirma saqlanmadi'),
          );
          return;
        }
        data.toast.success(
          data.isEditMode
            ? `Chegirma yangilandi: ${derived.selectedSupplierName} / ${derived.selectedIncoming?.documentNumber ?? data.incomingId}`
            : `Chegirma saqlandi: ${derived.selectedSupplierName} / ${derived.selectedIncoming?.documentNumber ?? data.incomingId}`,
        );
        data.navigate(data.discountsPath);
      })
      .catch((error) => {
        data.toast.error(
          resolveErrorMessage(
            error,
            data.isEditMode ? 'Chegirma yangilanmadi' : 'Chegirma saqlanmadi',
          ),
        );
      });
  }, [data, derived]);

  const toggleIncomingDetails = useCallback(
    (id: number) => {
      if (data.expandedIncomingId === id) {
        data.setExpandedIncomingId(null);
        return;
      }
      data.setExpandedIncomingId(id);
      if (data.incomingLinesMap[id]) return;
      data.setIncomingLinesLoadingId(id);
      void fetchIncomingLines(id)
        .then((lines) => {
          data.setIncomingLinesMap((prev) => ({ ...prev, [id]: lines }));
        })
        .catch((error) => {
          data.toast.error(resolveErrorMessage(error, "Kirim mahsulotlarini yuklab bo'lmadi"));
        })
        .finally(() =>
          data.setIncomingLinesLoadingId((current) => (current === id ? null : current)),
        );
    },
    [data],
  );

  return {
    ...data,
    ...derived,
    onSave,
    openIncomingModal: () => {
      if (!data.supplierId) {
        data.toast.error("Avval ta'minotchini tanlang");
        return;
      }
      data.setIncomingQuery('');
      data.setIncomingDateFilter('');
      data.setExpandedIncomingId(null);
      data.setIncomingModalOpen(true);
    },
    openSupplierModal: () => {
      data.setSupplierQuery('');
      data.setSupplierSearchMode('name');
      data.setSupplierModalOpen(true);
    },
    onSupplierSelect: (item: { id: number }) => {
      data.setSupplierId(String(item.id));
      data.setSupplierModalOpen(false);
    },
    selectIncoming: (id: number) => {
      data.setIncomingId(String(id));
      data.setIncomingModalOpen(false);
    },
    toggleIncomingDetails,
    onDiscountPercentChange: (value: string) =>
      data.setDiscountPercent(value.replace(/[^\d.]/g, '')),
  };
}
