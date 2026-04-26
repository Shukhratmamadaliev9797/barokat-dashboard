import type { Dispatch, SetStateAction } from 'react';
import type { SupplierSearchItem } from '@frontend-nx2/ui';
import type { ProductSearchItem } from '../../services/supplier-returns.api';
import type { ReturnLine } from '../types';
import { EMPTY_LINE } from '../utils';

type Params = {
  selectedSupplierId: string;
  lines: ReturnLine[];
  setLines: Dispatch<SetStateAction<ReturnLine[]>>;
  searchForLineId: number | null;
  setSearchForLineId: Dispatch<SetStateAction<number | null>>;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  setSearchOpen: Dispatch<SetStateAction<boolean>>;
  setSupplierSearchMode: Dispatch<SetStateAction<'name' | 'phone'>>;
  setSupplierSearchQuery: Dispatch<SetStateAction<string>>;
  setSupplierSearchOpen: Dispatch<SetStateAction<boolean>>;
  setSelectedSupplierId: Dispatch<SetStateAction<string>>;
  toast: {
    info: (message: string) => void;
    warning: (message: string) => void;
    error: (message: string) => void;
    success: (message: string) => void;
  };
};

export function useSupplierReturnCreateLineActions({
  selectedSupplierId,
  lines,
  setLines,
  searchForLineId,
  setSearchForLineId,
  setSearchQuery,
  setSearchOpen,
  setSupplierSearchMode,
  setSupplierSearchQuery,
  setSupplierSearchOpen,
  setSelectedSupplierId,
  toast,
}: Params) {
  const addLine = () => {
    setLines((prev) => [...prev, EMPTY_LINE(Date.now())]);
    toast.info("Yangi qator qo'shildi");
  };

  const removeLine = (id: number) => {
    if (lines.length === 1) return toast.warning("Kamida bitta qator qolishi kerak");
    setLines((prev) => prev.filter((line) => line.id !== id));
    toast.info("Qator o'chirildi");
  };

  const updateLine = (id: number, patch: Partial<ReturnLine>) =>
    setLines((prev) => prev.map((line) => (line.id === id ? { ...line, ...patch } : line)));

  const openSearch = (lineId: number) => {
    if (!selectedSupplierId) return toast.error("Avval ta'minotchini tanlang");
    setSearchForLineId(lineId);
    setSearchQuery('');
    setSearchOpen(true);
  };

  const onSelectProduct = (item: ProductSearchItem) => {
    if (!searchForLineId) return;
    updateLine(searchForLineId, {
      productId: item.id,
      product: item.title,
      unit: item.unit ?? 'dona',
      stock: Number(item.stock ?? 0),
      packCount: '1',
      qty: '',
      price: String(Math.max(0, Number(item.price ?? 0))),
    });
    setSearchOpen(false);
    toast.success('Mahsulot tanlandi');
  };

  const openSupplierSearch = () => {
    setSupplierSearchMode('name');
    setSupplierSearchQuery('');
    setSupplierSearchOpen(true);
  };

  const onSelectSupplier = (item: SupplierSearchItem) => {
    setSelectedSupplierId(String(item.id));
    setSupplierSearchOpen(false);
    setLines([EMPTY_LINE(1)]);
    toast.success("Ta'minotchi tanlandi");
  };

  return {
    addLine,
    removeLine,
    updateLine,
    openSearch,
    onSelectProduct,
    openSupplierSearch,
    onSelectSupplier,
  };
}
