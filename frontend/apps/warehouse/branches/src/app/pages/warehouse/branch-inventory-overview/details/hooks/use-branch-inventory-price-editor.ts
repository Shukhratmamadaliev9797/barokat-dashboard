import { useRef, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import type { Dispatch, SetStateAction } from 'react';
import type { InventoryRow } from '../types';
import {
  formatMoneyInputByCurrency,
  gatewayApiCandidates,
  parseMoneyInputByCurrency,
} from '../utils';

type Params = {
  branchId: number;
  setRows: Dispatch<SetStateAction<InventoryRow[]>>;
};

export function useBranchInventoryPriceEditor({ branchId, setRows }: Params) {
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const [editingRow, setEditingRow] = useState<InventoryRow | null>(null);
  const [salePriceInput, setSalePriceInput] = useState('');
  const [retailPriceInput, setRetailPriceInput] = useState('');
  const [savingPrice, setSavingPrice] = useState(false);

  const openEditModal = (row: InventoryRow) => {
    setEditingRow(row);
    setSalePriceInput(
      row.salePrice == null && row.sellingPrice == null
        ? ''
        : formatMoneyInputByCurrency(String(row.salePrice ?? row.sellingPrice), 'UZS', 2),
    );
    setRetailPriceInput(
      row.retailPrice == null
        ? ''
        : formatMoneyInputByCurrency(String(row.retailPrice), 'UZS', 2),
    );
  };

  const closeEditModal = () => {
    if (savingPrice) return;
    setEditingRow(null);
    setSalePriceInput('');
    setRetailPriceInput('');
  };

  const canSaveSellingPrice =
    editingRow !== null &&
    salePriceInput.trim().length > 0 &&
    retailPriceInput.trim().length > 0 &&
    Number.isFinite(parseMoneyInputByCurrency(salePriceInput)) &&
    Number.isFinite(parseMoneyInputByCurrency(retailPriceInput)) &&
    parseMoneyInputByCurrency(salePriceInput) >= 0 &&
    parseMoneyInputByCurrency(retailPriceInput) >= 0 &&
    !savingPrice;

  const saveSellingPrice = async () => {
    if (!editingRow || !canSaveSellingPrice) return;

    const nextSalePrice = parseMoneyInputByCurrency(salePriceInput);
    const nextRetailPrice = parseMoneyInputByCurrency(retailPriceInput);

    setSavingPrice(true);
    try {
      let updated = false;
      for (const base of gatewayApiCandidates()) {
        const response = await fetch(
          `${base}/branches/${branchId}/inventory-line/${editingRow.id}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              sellingPrice: nextSalePrice,
              salePrice: nextSalePrice,
              retailPrice: nextRetailPrice,
            }),
          },
        ).catch(() => null);

        if (!response?.ok) continue;
        updated = true;
        break;
      }

      if (!updated) throw new Error("Sotish narxlarini yangilab bo'lmadi");

      setRows((prev) =>
        prev.map((row) =>
          row.id === editingRow.id
            ? {
                ...row,
                sellingPrice: nextSalePrice,
                salePrice: nextSalePrice,
                retailPrice: nextRetailPrice,
              }
            : row,
        ),
      );

      closeEditModal();
      toastRef.current.success("Sotish narxlari yangilandi.");
    } catch {
      toastRef.current.error("Sotish narxlarini yangilab bo'lmadi.");
    } finally {
      setSavingPrice(false);
    }
  };

  return {
    canSaveSellingPrice,
    closeEditModal,
    editingRow,
    openEditModal,
    retailPriceInput,
    salePriceInput,
    saveSellingPrice,
    savingPrice,
    setRetailPriceInput,
    setSalePriceInput,
  };
}
