import { useState } from 'react';
import type { BookVariantSearchItem, DraftLine } from '../types';
import { toNumber } from '../utils';

export function useBranchReplenishmentDraftLines() {
  const [draftLines, setDraftLines] = useState<DraftLine[]>([]);
  const [formError, setFormError] = useState('');

  const appendDraftLine = (item: BookVariantSearchItem, qty: number) => {
    const availableStock = Math.max(0, Math.trunc(toNumber(item.currentStock)));
    const existingRequested =
      draftLines.find((line) => line.bookVariantId === item.id)?.requestedQuantity ?? 0;

    if (availableStock <= 0) {
      setFormError('Asosiy omborda qoldiq yo‘q');
      return;
    }
    if (existingRequested + qty > availableStock) {
      setFormError(`Asosiy omborda maksimal ${availableStock} ta mavjud`);
      return;
    }

    const unitPrice = toNumber(item.wholesalePrice);
    const retailPrice = toNumber(item.retailPrice);
    const branchSaleUnitPrice = retailPrice > 0 ? retailPrice : 0;
    setDraftLines((prev) => {
      const existingIndex = prev.findIndex((line) => line.bookVariantId === item.id);
      if (existingIndex === -1) {
        return [
          ...prev,
          {
            bookVariantId: item.id,
            title: item.productName?.trim() || item.title,
            unitPrice,
            branchSaleUnitPrice,
            requestedQuantity: qty,
            availableStock,
          },
        ];
      }
      return prev.map((line, index) =>
        index === existingIndex
          ? {
              ...line,
              unitPrice: unitPrice > 0 ? unitPrice : line.unitPrice,
              branchSaleUnitPrice: branchSaleUnitPrice > 0 ? branchSaleUnitPrice : line.branchSaleUnitPrice,
              requestedQuantity: line.requestedQuantity + qty,
              availableStock,
            }
          : line,
      );
    });
    setFormError('');
  };

  const quickAddLine = (item: BookVariantSearchItem) => appendDraftLine(item, 1);

  const removeLine = (bookVariantId: number) => {
    setDraftLines((prev) => prev.filter((item) => item.bookVariantId !== bookVariantId));
  };

  const updateLineQuantity = (bookVariantId: number, value: string) => {
    const currentLine = draftLines.find((line) => line.bookVariantId === bookVariantId);
    if (!currentLine) return;

    const parsed = Number(value);
    const normalized = Number.isFinite(parsed) ? Math.max(1, Math.trunc(parsed)) : 1;
    const maxStock = Math.max(0, Math.trunc(currentLine.availableStock));

    if (maxStock <= 0) {
      setDraftLines((prev) => prev.filter((line) => line.bookVariantId !== bookVariantId));
      setFormError('Asosiy omborda qoldiq yo‘q');
      return;
    }

    const clamped = Math.min(normalized, maxStock);
    if (clamped !== normalized) setFormError(`Asosiy omborda maksimal ${maxStock} ta mavjud`);
    else setFormError('');

    setDraftLines((prev) =>
      prev.map((line) =>
        line.bookVariantId === bookVariantId ? { ...line, requestedQuantity: clamped } : line,
      ),
    );
  };

  const stepLineQuantity = (bookVariantId: number, delta: number) => {
    const current =
      draftLines.find((line) => line.bookVariantId === bookVariantId)?.requestedQuantity ?? 1;
    updateLineQuantity(bookVariantId, String(current + delta));
  };

  const updateLineBranchSalePrice = (bookVariantId: number, value: string) => {
    const currentLine = draftLines.find((line) => line.bookVariantId === bookVariantId);
    if (!currentLine) return;
    const parsed = Number(value);
    const normalized = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    setDraftLines((prev) =>
      prev.map((line) =>
        line.bookVariantId === bookVariantId
          ? { ...line, branchSaleUnitPrice: normalized }
          : line,
      ),
    );
  };

  const resetDraft = () => {
    setDraftLines([]);
    setFormError('');
  };

  return {
    appendDraftLine,
    draftLines,
    formError,
    quickAddLine,
    removeLine,
    resetDraft,
    setDraftLines,
    setFormError,
    stepLineQuantity,
    updateLineQuantity,
    updateLineBranchSalePrice,
  };
}
