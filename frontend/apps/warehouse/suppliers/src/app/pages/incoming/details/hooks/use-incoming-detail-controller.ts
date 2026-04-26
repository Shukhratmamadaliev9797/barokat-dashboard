import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import { normalizeApiBaseUrl } from '../../services/incoming.api';
import { readError, toAmount, toArray } from '../utils';
import type {
  BookLite,
  BookVariantLite,
  ReceiptDetail,
} from '../types';

export function useIncomingDetailController() {
  const navigate = useNavigate();
  const { id } = useParams();
  const toast = useToast();
  const receiptId = Number(id ?? 0);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [detail, setDetail] = useState<ReceiptDetail | null>(null);
  const [productNameByVariantId, setProductNameByVariantId] = useState<Record<number, string>>({});
  const [variantMetaByVariantId, setVariantMetaByVariantId] = useState<
    Record<number, { barcode: string; unit: string; stock: string }>
  >({});
  const [supplierName, setSupplierName] = useState<string>('-');
  const [confirmedByDisplay, setConfirmedByDisplay] = useState<string>('-');

  const load = useCallback(async () => {
    if (!receiptId) {
      setDetail(null);
      setLoadError("Kirim hujjati topilmadi");
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(null);
    const apiBase = normalizeApiBaseUrl();
    const response = await fetch(`${apiBase}/purchase-receipts/${receiptId}`, {
      credentials: 'include',
    });
    if (!response.ok) {
      setDetail(null);
      setLoadError("Kirim ma'lumotini yuklab bo'lmadi");
      setLoading(false);
      return;
    }

    const payload = (await response.json().catch(() => null)) as ReceiptDetail | null;
    setDetail(payload);
    setConfirmedByDisplay('-');
    setProductNameByVariantId({});
    setVariantMetaByVariantId({});

    const supplierId = Number(payload?.supplierId ?? 0);
    if (supplierId > 0) {
      const supplierResponse = await fetch(`${apiBase}/suppliers/${supplierId}`, {
        credentials: 'include',
      });
      if (supplierResponse.ok) {
        const supplierPayload = (await supplierResponse.json().catch(() => null)) as {
          name?: string;
        } | null;
        setSupplierName(String(supplierPayload?.name ?? '-'));
      } else {
        setSupplierName(`ID: ${supplierId}`);
      }
    } else {
      setSupplierName('-');
    }

    const confirmedByRaw = String(payload?.confirmedBy ?? '').trim();
    if (confirmedByRaw) {
      const confirmedById = Number(confirmedByRaw);
      if (Number.isInteger(confirmedById) && confirmedById > 0) {
        const userResponse = await fetch(`${apiBase}/users/${confirmedById}`, {
          credentials: 'include',
        });
        if (userResponse.ok) {
          const userPayload = (await userResponse.json().catch(() => null)) as {
            username?: string;
          } | null;
          setConfirmedByDisplay(userPayload?.username?.trim() || String(confirmedById));
        } else {
          setConfirmedByDisplay(String(confirmedById));
        }
      } else {
        setConfirmedByDisplay(confirmedByRaw);
      }
    }

    if (payload?.lines?.length) {
      const [variantsResponse, booksResponse] = await Promise.all([
        fetch(`${apiBase}/book-variants`, { credentials: 'include' }),
        fetch(`${apiBase}/books`, { credentials: 'include' }),
      ]);
      const variants = toArray<BookVariantLite>(
        variantsResponse.ok ? await variantsResponse.json().catch(() => null) : null,
      );
      const books = toArray<BookLite>(
        booksResponse.ok ? await booksResponse.json().catch(() => null) : null,
      );
      const titleByBookId = new Map<number, string>(
        books.map((item) => [Number(item.id), String(item.title ?? '-').trim() || '-']),
      );
      const nextMap: Record<number, string> = {};
      const nextMeta: Record<number, { barcode: string; unit: string; stock: string }> = {};
      variants.forEach((variant) => {
        const variantId = Number(variant.id);
        if (!variantId) return;
        nextMap[variantId] = titleByBookId.get(Number(variant.bookId ?? 0)) ?? '-';
        nextMeta[variantId] = {
          barcode: String(variant.barcode ?? '').trim() || '-',
          unit: String(variant.unit ?? '').trim() || 'dona',
          stock: variant.currentStock == null ? '-' : String(variant.currentStock),
        };
      });
      setProductNameByVariantId(nextMap);
      setVariantMetaByVariantId(nextMeta);
    }

    setLoading(false);
  }, [receiptId]);

  useEffect(() => {
    void load();
  }, [load]);

  const postAction = async (action: 'confirm' | 'cancel') => {
    if (!detail || processing) return;
    setProcessing(true);
    const apiBase = normalizeApiBaseUrl();
    const response = await fetch(`${apiBase}/purchase-receipts/${detail.id}/${action}`, {
      method: 'POST',
      credentials: 'include',
    });
    if (!response.ok) {
      toast.error(await readError(response, 'Amalni bajarishda xatolik yuz berdi'));
      setProcessing(false);
      return;
    }
    await load();
    toast.success(action === 'confirm' ? 'Kirim tasdiqlandi' : 'Kirim bekor qilindi');
    setProcessing(false);
  };

  const totalQuantity =
    detail?.lines.reduce((sum, line) => sum + Math.max(0, line.quantity), 0) ?? 0;
  const totalIncomingAmount =
    detail?.lines.reduce((sum, line) => sum + Math.max(0, toAmount(line.incomingPrice) * line.quantity), 0) ??
    0;

  return {
    navigate,
    loading,
    loadError,
    processing,
    detail,
    supplierName,
    confirmedByDisplay,
    productNameByVariantId,
    variantMetaByVariantId,
    totalQuantity,
    totalIncomingAmount,
    postAction,
    retryLoad: load,
  };
}
