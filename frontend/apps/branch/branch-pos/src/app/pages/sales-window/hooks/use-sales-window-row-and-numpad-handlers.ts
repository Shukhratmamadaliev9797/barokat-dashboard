import { useMemo } from 'react';
import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import { parseMoneyInputByCurrency } from '@frontend-nx2/ui';
import {
  isEditableField,
  readSelection,
  setFieldValue,
  toRowSnapshot,
} from '../utils';
import type { EditableField, PosCatalogItem, PosRowItem } from '../types';

type Params = {
  returnSourceSale: unknown;
  selectedProduct: PosCatalogItem | null;
  selectedProductAvailableStock: number;
  productPriceDraft: string;
  productQuantityDraft: string;
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setSearch: Dispatch<SetStateAction<string>>;
  setRecommendations: Dispatch<SetStateAction<PosCatalogItem[]>>;
  setProductModalError: Dispatch<SetStateAction<string>>;
  closeProductPickerModal: () => void;
  lastFocusedEditableFieldRef: MutableRefObject<EditableField | null>;
};

export function useSalesWindowRowAndNumpadHandlers({
  returnSourceSale,
  selectedProduct,
  selectedProductAvailableStock,
  productPriceDraft,
  productQuantityDraft,
  setRows,
  setSearch,
  setRecommendations,
  setProductModalError,
  closeProductPickerModal,
  lastFocusedEditableFieldRef,
}: Params) {
  const parsedProductPriceDraft = parseMoneyInputByCurrency(productPriceDraft);
  const parsedProductQuantityDraft = parseMoneyInputByCurrency(productQuantityDraft);
  const sanitizedProductQuantityDraft = Number.isFinite(parsedProductQuantityDraft)
    ? Math.max(0, Math.floor(parsedProductQuantityDraft))
    : 0;

  const addProductToRow = (
    product: PosCatalogItem,
    quantityToAdd: number,
    priceToUse: number,
    priceTier: PosRowItem['priceTier'],
  ) => {
    if (returnSourceSale) return;
    const normalizedQuantity = Math.max(0, Math.floor(quantityToAdd));
    if (!normalizedQuantity || priceToUse <= 0) return;
    const snapshot = toRowSnapshot({ ...product, price: priceToUse });
    setRows((prev) => {
      const existing = prev.find((row) => row.variantId === product.variantId);
      if (!existing) {
        return [
          ...prev,
          {
            ...snapshot,
            quantity: Math.min(product.totalStock, normalizedQuantity),
            priceTier,
          },
        ];
      }
      const availableToAdd = Math.max(0, existing.totalStock - existing.quantity);
      const addedQuantity = Math.min(availableToAdd, normalizedQuantity);
      return prev.map((row) =>
        row.variantId !== product.variantId
          ? row
          : { ...row, ...snapshot, quantity: row.quantity + addedQuantity, priceTier },
      );
    });
    setSearch('');
    setRecommendations([]);
  };

  const saveSelectedProductToTable = () => {
    if (!selectedProduct) return;
    if (selectedProductAvailableStock <= 0) {
      setProductModalError('Bu mahsulotdan qoldiq qolmagan.');
      return;
    }
    if (sanitizedProductQuantityDraft <= 0) {
      setProductModalError("Miqdor 0 dan katta bo'lishi kerak.");
      return;
    }
    if (sanitizedProductQuantityDraft > selectedProductAvailableStock) {
      setProductModalError(`Maksimal miqdor: ${selectedProductAvailableStock}`);
      return;
    }
    if (parsedProductPriceDraft <= 0) {
      setProductModalError("Narx 0 dan katta bo'lishi kerak.");
      return;
    }
    if (parsedProductPriceDraft < selectedProduct.retailPrice) {
      setProductModalError("Kiritilgan narx chakana narxdan kam bo'lishi mumkin emas.");
      return;
    }
    addProductToRow(
      selectedProduct,
      sanitizedProductQuantityDraft,
      parsedProductPriceDraft,
      'retail',
    );
    closeProductPickerModal();
  };

  const changeQuantity = (variantId: number, delta: number) => {
    setRows((prev) =>
      prev.map((item) =>
        item.variantId !== variantId
          ? item
          : {
              ...item,
              quantity: Math.max(0, Math.min(item.totalStock, item.quantity + delta)),
            },
      ),
    );
  };

  const setQuantityFromInput = (variantId: number, rawValue: string) => {
    const digitsOnly = rawValue.replace(/[^0-9]/g, '');
    const parsedQuantity = digitsOnly ? Number(digitsOnly) : 0;
    const normalizedQuantity = Number.isFinite(parsedQuantity)
      ? Math.max(0, Math.floor(parsedQuantity))
      : 0;
    setRows((prev) =>
      prev.map((item) =>
        item.variantId !== variantId
          ? item
          : { ...item, quantity: Math.min(item.totalStock, normalizedQuantity) },
      ),
    );
  };

  const removeRow = (variantId: number) => {
    setRows((prev) => prev.filter((item) => item.variantId !== variantId));
  };

  const resolveNumpadTarget = () => {
    if (isEditableField(document.activeElement)) return document.activeElement;
    const remembered = lastFocusedEditableFieldRef.current;
    if (remembered && document.contains(remembered) && isEditableField(remembered)) {
      return remembered;
    }
    return null;
  };

  const applyNumpadAction = (action: string) => {
    const target = resolveNumpadTarget();
    if (!target) return;
    target.focus();
    const currentValue = target.value ?? '';
    const { start, end } = readSelection(target);
    if (action === 'clear') return void setFieldValue(target, '', 0);
    if (action === 'backspace') {
      const next =
        start !== end
          ? `${currentValue.slice(0, start)}${currentValue.slice(end)}`
          : start > 0
            ? `${currentValue.slice(0, start - 1)}${currentValue.slice(end)}`
            : currentValue;
      if (next !== currentValue) setFieldValue(target, next, Math.max(0, start - 1));
      return;
    }
    if (action === 'delete-forward') {
      const next =
        start !== end
          ? `${currentValue.slice(0, start)}${currentValue.slice(end)}`
          : start < currentValue.length
            ? `${currentValue.slice(0, start)}${currentValue.slice(start + 1)}`
            : currentValue;
      if (next !== currentValue) setFieldValue(target, next, start);
      return;
    }
    const next = `${currentValue.slice(0, start)}${action}${currentValue.slice(end)}`;
    setFieldValue(target, next, start + action.length);
  };

  return useMemo(
    () => ({
      parsedProductPriceDraft,
      sanitizedProductQuantityDraft,
      addProductToRow,
      saveSelectedProductToTable,
      changeQuantity,
      setQuantityFromInput,
      removeRow,
      applyNumpadAction,
    }),
    [parsedProductPriceDraft, sanitizedProductQuantityDraft],
  );
}
