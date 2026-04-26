import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  fetchBranchMe,
  fetchRequestById,
  fetchVariantSnapshot,
  processRequestStatus,
} from '../services';
import type {
  ReplenishmentRequestLineResponse,
  RequestLineTableRow,
  ReplenishmentRequestResponse,
  VariantSnapshot,
} from '../types';
import { toNumber } from '../utils';

export function useBranchReplenishmentRequestDetails() {
  const { requestId } = useParams<{ requestId: string }>();
  const [searchParams] = useSearchParams();

  const [request, setRequest] = useState<ReplenishmentRequestResponse | null>(null);
  const [branchName, setBranchName] = useState('');
  const [variantSnapshotById, setVariantSnapshotById] = useState<
    Record<number, VariantSnapshot>
  >({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const numericRequestId = Number(requestId);
  const activeTab = searchParams.get('tab') || 'submitted';

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!Number.isInteger(numericRequestId) || numericRequestId <= 0) {
        setLoading(false);
        setError('Buyurtma ID noto‘g‘ri');
        return;
      }

      setLoading(true);
      setError('');

      try {
        const item = await fetchRequestById(numericRequestId);

        if (!item) {
          if (!cancelled) {
            setError('Buyurtma topilmadi');
            setLoading(false);
          }
          return;
        }

        const [branch, snapshots] = await Promise.all([
          fetchBranchMe(),
          Promise.all(
            Array.from(
              new Set(
                item.lines
                  ?.map((line) => Number(line.bookVariantId))
                  .filter((id) => Number.isInteger(id) && id > 0) ?? [],
              ),
            ).map(async (id) => [id, await fetchVariantSnapshot(id)] as const),
          ),
        ]);

        if (cancelled) return;

        setBranchName(branch?.name?.trim() || `Filial #${item.branchId}`);
        setVariantSnapshotById(
          snapshots.reduce<Record<number, VariantSnapshot>>((acc, [id, snapshot]) => {
            acc[id] = snapshot;
            return acc;
          }, {}),
        );
        setRequest(item);
      } catch {
        if (!cancelled) {
          setError("Buyurtma ma'lumotini yuklab bo'lmadi");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [numericRequestId]);

  const getLineTransferUnitPrice = (line: ReplenishmentRequestLineResponse): number => {
    const snapshotPrice = toNumber(line.transferUnitPrice);
    if (snapshotPrice > 0) return snapshotPrice;
    return toNumber(variantSnapshotById[line.bookVariantId]?.wholesalePrice);
  };

  const getLineSaleUnitPrice = (line: ReplenishmentRequestLineResponse): number => {
    const explicit = toNumber(line.branchSaleUnitPrice);
    if (explicit > 0) return explicit;
    const variantSnapshot = variantSnapshotById[line.bookVariantId];
    const snapshotSale = toNumber(variantSnapshot?.salePrice);
    if (snapshotSale > 0) return snapshotSale;
    const snapshotRetail = toNumber(variantSnapshot?.retailPrice);
    if (snapshotRetail > 0) return snapshotRetail;
    return getLineTransferUnitPrice(line);
  };

  const totalQuantity = useMemo(
    () =>
      request?.lines?.reduce((sum, line) => sum + toNumber(line.requestedQuantity), 0) ??
      0,
    [request],
  );

  const totalAmount = useMemo(
    () =>
      request?.lines?.reduce((sum, line) => {
        const unitPrice = getLineSaleUnitPrice(line);
        return sum + toNumber(line.requestedQuantity) * unitPrice;
      }, 0) ?? 0,
    [request, variantSnapshotById],
  );

  const requestedByLabel = request?.requestedByUserId?.trim() || '-';

  const lineRows = useMemo<RequestLineTableRow[]>(
    () =>
      request?.lines?.map((line) => {
        const snapshot = variantSnapshotById[line.bookVariantId];
        const transferPrice = getLineTransferUnitPrice(line);
        const salePrice = getLineSaleUnitPrice(line);
        const quantity = toNumber(line.requestedQuantity);

        return {
          id: line.id,
          product: snapshot?.title || `Variant #${line.bookVariantId}`,
          transferPrice,
          salePrice,
          quantity,
          transferTotal: transferPrice * quantity,
          saleTotal: salePrice * quantity,
        };
      }) ?? [],
    [request, variantSnapshotById],
  );

  const onProcessRequest = async (next: 'rejected' | 'fulfilled') => {
    if (!request) return false;

    setSubmitting(true);
    setError('');

    try {
      const ok = await processRequestStatus({ requestId: request.id, next });

      if (!ok) {
        setError(
          next === 'fulfilled'
            ? "Buyurtmani qabul qilib bo'lmadi"
            : "Buyurtmani bekor qilib bo'lmadi",
        );
        return false;
      }

      return true;
    } catch {
      setError(
        next === 'fulfilled'
          ? "Buyurtmani qabul qilib bo'lmadi"
          : "Buyurtmani bekor qilib bo'lmadi",
      );
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return {
    activeTab,
    request,
    branchName,
    loading,
    submitting,
    error,
    requestedByLabel,
    lineRows,
    totalQuantity,
    totalAmount,
    onProcessRequest,
  };
}
