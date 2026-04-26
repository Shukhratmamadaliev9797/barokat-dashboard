import { useEffect, useMemo, useRef, useState } from 'react';
import {
  fetchInventoryDocument,
  fetchInventoryDocumentMovements,
} from '../../services/inventory.api';
import type {
  InventoryDocument,
  InventoryDocumentLine,
  InventoryDocumentMovement,
} from '../../types/inventory.types';
import { calculateInventoryDetailSummary } from '../utils/inventory-details.utils';

type ToastLike = {
  error: (message: string) => void;
};

export function useInventoryDetailsPage(params: {
  id: string | undefined;
  toast: ToastLike;
}) {
  const { id, toast } = params;
  const toastErrorRef = useRef(toast.error);
  toastErrorRef.current = toast.error;
  const [isLoading, setIsLoading] = useState(true);
  const [doc, setDoc] = useState<InventoryDocument | null>(null);
  const [lines, setLines] = useState<InventoryDocumentLine[]>([]);
  const [movements, setMovements] = useState<InventoryDocumentMovement[]>([]);

  useEffect(() => {
    if (!id) return;

    void (async () => {
      setIsLoading(true);
      try {
        const data = await fetchInventoryDocument(Number(id));
        const movementRows = await fetchInventoryDocumentMovements(Number(id));
        setDoc(data);
        setLines(data.lines ?? []);
        setMovements(movementRows);
      } catch (error) {
        toastErrorRef.current(
          error instanceof Error ? error.message : 'Hujjatni olishda xatolik',
        );
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id]);

  const summary = useMemo(
    () => calculateInventoryDetailSummary(lines),
    [lines],
  );

  return {
    doc,
    id,
    isLoading,
    lines,
    movements,
    summary,
  };
}
