import { useEffect, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import { normalizeApiBaseUrl } from '../../services/incoming.api';
import type {
  IncomingProductDetails,
  IncomingProductHistory,
  ProductSearchItem,
} from '../types/incoming-create.types';

export function useIncomingCreateProductDetails(selectedItem: ProductSearchItem | null) {
  const toast = useToast();
  const [details, setDetails] = useState<IncomingProductDetails | null>(null);
  const [history, setHistory] = useState<IncomingProductHistory | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!selectedItem) {
      setDetails(null);
      setHistory(null);
      setIsLoading(false);
      return;
    }
    const controller = new AbortController();
    void (async () => {
      setIsLoading(true);
      try {
        const apiBase = normalizeApiBaseUrl();
        const [batchesRes, suppliersRes, variantRes] = await Promise.all([
          fetch(`${apiBase}/inventory-batches`, { credentials: 'include', signal: controller.signal }),
          fetch(`${apiBase}/suppliers`, { credentials: 'include', signal: controller.signal }),
          fetch(`${apiBase}/book-variants/${selectedItem.id}`, {
            credentials: 'include',
            signal: controller.signal,
          }),
        ]);

        const batchesData = await batchesRes.json().catch(() => []);
        const suppliersData = await suppliersRes.json().catch(() => []);
        const variant = await variantRes.json().catch(() => null);
        const allBatches = Array.isArray(batchesData) ? batchesData : batchesData?.data ?? [];
        const allSuppliers = Array.isArray(suppliersData) ? suppliersData : suppliersData?.data ?? [];

        let bookData: any = null;
        if (variant?.bookId) {
          const bookRes = await fetch(`${apiBase}/books/${variant.bookId}`, {
            credentials: 'include',
            signal: controller.signal,
          });
          bookData = await bookRes.json().catch(() => null);
        }

        setDetails({
          title: bookData?.title ?? selectedItem.title ?? '',
          productName: bookData?.productName,
          barcode: variant?.barcode ?? selectedItem.barcode,
          imageUrl: variant?.imageUrl,
          createdAt: variant?.createdAt,
          itemType: bookData?.itemType ?? selectedItem.itemType,
          unit: variant?.unit,
        });

        const supplierNames = new Map(
          allSuppliers.map((item: any) => [Number(item.id ?? 0), String(item.name ?? '-')]),
        );
        const rows = allBatches
          .filter((item: any) => Number(item.bookVariantId) === Number(selectedItem.id))
          .sort(
            (a: any, b: any) =>
              new Date(String(b.receivedAt ?? '')).getTime() -
              new Date(String(a.receivedAt ?? '')).getTime(),
          );

        const entries = rows.map((item: any) => ({
          receivedAt: item.receivedAt,
          supplierName: supplierNames.get(Number(item.supplierId ?? 0)) ?? '-',
          quantity: Number(item.quantity ?? 0),
          supplierPrice: String(item.supplierPrice ?? item.costPrice ?? item.incomingPrice ?? '0.00'),
          incomingPrice: String(item.incomingPrice ?? item.costPrice ?? item.supplierPrice ?? '0.00'),
          wholesalePrice: String(item.wholesalePrice ?? '0.00'),
          salePrice: String(item.salePrice ?? '0.00'),
          retailPrice: String(item.retailPrice ?? '0.00'),
          purchasePrice: String(item.costPrice ?? item.incomingPrice ?? item.supplierPrice ?? '0.00'),
        }));
        setHistory({ count: rows.length, entries });
      } catch {
        setDetails(null);
        setHistory({ count: 0, entries: [] });
        toast.error("Kirimlar ro'yxatini yuklab bo'lmadi");
      } finally {
        setIsLoading(false);
      }
    })();
    return () => controller.abort();
  }, [selectedItem, toast]);

  return { details, history, isLoading };
}

