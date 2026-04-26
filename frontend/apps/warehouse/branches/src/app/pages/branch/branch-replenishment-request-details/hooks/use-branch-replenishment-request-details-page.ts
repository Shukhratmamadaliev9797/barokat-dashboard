import { useEffect, useMemo, useState } from 'react';
import type {
  BranchDetail,
  ReplenishmentRequestResponse,
  VariantSnapshot,
} from '../types/branch-replenishment-request-details.types';
import {
  fetchVariantSnapshot,
  gatewayApiBase,
  readJson,
  toNumber,
  toObject,
} from '../utils/branch-replenishment-request-details.utils';

type Params = {
  numericRequestId: number;
  onProcessed: () => void;
};

export function useBranchReplenishmentRequestDetailsPage({
  numericRequestId,
  onProcessed,
}: Params) {
  const [request, setRequest] = useState<ReplenishmentRequestResponse | null>(null);
  const [branchName, setBranchName] = useState('');
  const [variantSnapshotById, setVariantSnapshotById] = useState<
    Record<number, VariantSnapshot>
  >({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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
        const response = await fetch(
          `${gatewayApiBase()}/branch/replenishment-requests/${numericRequestId}`,
          { credentials: 'include' },
        );
        if (!response.ok) {
          if (!cancelled) {
            setError("Buyurtma ma'lumotini yuklab bo'lmadi");
            setLoading(false);
          }
          return;
        }

        const payload = await readJson(response);
        const item = toObject<ReplenishmentRequestResponse>(payload);
        if (!item) {
          if (!cancelled) {
            setError('Buyurtma topilmadi');
            setLoading(false);
          }
          return;
        }

        const [branchResponse, snapshots] = await Promise.all([
          fetch(`${gatewayApiBase()}/branch/me`, { credentials: 'include' }),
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

        if (branchResponse.ok) {
          const branchPayload = await readJson(branchResponse);
          const branch = toObject<BranchDetail>(branchPayload);
          setBranchName(branch?.name?.trim() || `Filial #${item.branchId}`);
        } else {
          setBranchName(`Filial #${item.branchId}`);
        }

        setVariantSnapshotById(
          snapshots.reduce<Record<number, VariantSnapshot>>((acc, [id, snapshot]) => {
            acc[id] = snapshot;
            return acc;
          }, {}),
        );
        setRequest(item);
      } catch {
        if (!cancelled) setError("Buyurtma ma'lumotini yuklab bo'lmadi");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [numericRequestId]);

  const totalQuantity = useMemo(
    () => request?.lines?.reduce((sum, line) => sum + toNumber(line.requestedQuantity), 0) ?? 0,
    [request],
  );

  const totalAmount = useMemo(
    () =>
      request?.lines?.reduce((sum, line) => {
        const unitPrice = variantSnapshotById[line.bookVariantId]?.unitPrice ?? 0;
        return sum + toNumber(line.requestedQuantity) * unitPrice;
      }, 0) ?? 0,
    [request, variantSnapshotById],
  );

  const processRequest = async (next: 'rejected' | 'delivered') => {
    if (!request) return;
    setSubmitting(true);
    setError('');
    try {
      const endpoint = next === 'delivered' ? 'delivered' : 'reject';
      const response = await fetch(
        `${gatewayApiBase()}/branch/replenishment-requests/${request.id}/${endpoint}`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next === 'rejected' ? { reason: 'Branch user cancelled request' } : {}),
        },
      );
      if (!response.ok) {
        setError(
          next === 'delivered'
            ? "Buyurtmani qabul qilib bo'lmadi"
            : "Buyurtmani bekor qilib bo'lmadi",
        );
        return;
      }
      onProcessed();
    } catch {
      setError(
        next === 'delivered'
          ? "Buyurtmani qabul qilib bo'lmadi"
          : "Buyurtmani bekor qilib bo'lmadi",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return {
    branchName,
    error,
    loading,
    request,
    submitting,
    totalAmount,
    totalQuantity,
    variantSnapshotById,
    processRequest,
  };
}

