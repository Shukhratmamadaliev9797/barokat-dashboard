import { useMemo, useRef, useState } from 'react';
import { recalculateIncomingRows } from '../utils/incoming-create-calculation';
import {
  Oe,
  Re,
  y,
} from '../utils';
import type { IncomingCreateRow, IncomingCurrency } from '../types/incoming-create.types';

export function useIncomingCreateRows(
  totalExtraCost: string,
  currency: IncomingCurrency,
) {
  const nextRowIdRef = useRef(2);
  const [rows, setRows] = useState<IncomingCreateRow[]>([Re(1)]);

  const patchRow = (rowId: number, patch: Partial<IncomingCreateRow>) => {
    setRows((prev) => {
      const next = prev.map((row) => (row.id === rowId ? { ...row, ...patch } : row));
      return recalculateIncomingRows(next, totalExtraCost, currency);
    });
  };

  const setRowsWithRecalc = (nextRows: IncomingCreateRow[]) => {
    setRows(recalculateIncomingRows(nextRows, totalExtraCost, currency));
  };

  const addRow = () => {
    const id = nextRowIdRef.current;
    nextRowIdRef.current += 1;
    setRows((prev) => recalculateIncomingRows([...prev, Re(id)], totalExtraCost, currency));
  };

  const removeRow = (rowId: number) => {
    setRows((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((row) => row.id !== rowId);
      return recalculateIncomingRows(next, totalExtraCost, currency);
    });
  };

  const totals = useMemo(() => {
    const totalQuantity = rows.reduce((sum, row) => sum + Math.max(0, y(row.quantity)), 0);
    const supplierTotal = rows.reduce((sum, row) => sum + Math.max(0, y(row.supplierAmount)), 0);
    const incomingTotal = rows.reduce((sum, row) => sum + Math.max(0, y(row.incomingAmount)), 0);
    return {
      totalQuantity,
      supplierTotal,
      incomingTotal,
      hasSelectedLines:
        rows.filter((row) => Number(row.bookVariantId) > 0 && y(row.quantity) > 0).length > 0,
    };
  }, [rows]);

  const hydrateRows = (nextRows: IncomingCreateRow[], nextAutoId: number) => {
    nextRowIdRef.current = nextAutoId;
    setRowsWithRecalc(nextRows.length > 0 ? nextRows : [Re(1)]);
  };

  return {
    rows,
    setRowsWithRecalc,
    patchRow,
    addRow,
    removeRow,
    totals,
    hydrateRows,
    parseMoneyValue: Oe,
  };
}
