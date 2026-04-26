import { useEffect, useMemo, useState } from 'react';
import type {
  ReplenishmentRequestResponse,
  RequestListTabKey,
  VariantSnapshot,
} from '../types';
import {
  fetchVariantSnapshot,
  formatDateTime,
  formatRequestStatus,
  gatewayApiBase,
  readJson,
  toArray,
  toNumber,
  toObject,
} from '../utils';

type ActionsMenuState = { id: number; top: number; left: number } | null;

export function useBranchReplenishmentRequestsList(
  primaryBranchId: number | null,
  sourceWarehouseId: number,
) {
  const [requests, setRequests] = useState<ReplenishmentRequestResponse[]>([]);
  const [variantSnapshotById, setVariantSnapshotById] = useState<Record<number, VariantSnapshot>>(
    {},
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [listSearch, setListSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [activeRequestTab, setActiveRequestTab] = useState<RequestListTabKey>('submitted');
  const [cancellingRequestId, setCancellingRequestId] = useState<number | null>(null);
  const [openActionsMenu, setOpenActionsMenu] = useState<ActionsMenuState>(null);

  useEffect(() => {
    let cancelled = false;
    const loadRequests = async () => {
      if (!primaryBranchId) {
        if (!cancelled) setRequests([]);
        return;
      }
      setLoading(true);
      setError('');
      const response = await fetch(`${gatewayApiBase()}/branch/replenishment-requests`, {
        credentials: 'include',
      });
      if (!response.ok) {
        if (!cancelled) {
          setLoading(false);
          setError("So'rovlarni yuklab bo'lmadi");
        }
        return;
      }
      const payload = await readJson(response);
      if (!cancelled) {
        setRequests(toArray<ReplenishmentRequestResponse>(payload));
        setLoading(false);
      }
    };
    void loadRequests();
    return () => {
      cancelled = true;
    };
  }, [primaryBranchId]);

  useEffect(() => {
    let cancelled = false;
    const uniqueIds = Array.from(
      new Set(
        requests
          .flatMap((request) => request.lines?.map((line) => Number(line.bookVariantId)) ?? [])
          .filter((id) => Number.isInteger(id) && id > 0),
      ),
    );
    const missingIds = uniqueIds.filter((id) => !variantSnapshotById[id]);
    if (missingIds.length === 0) return;
    const loadMissingSnapshots = async () => {
      const entries = await Promise.all(
        missingIds.map(async (id) => [id, await fetchVariantSnapshot(id, sourceWarehouseId)] as const),
      );
      if (cancelled) return;
      setVariantSnapshotById((prev) => {
        const next = { ...prev };
        entries.forEach(([id, snapshot]) => {
          next[id] = snapshot;
        });
        return next;
      });
    };
    void loadMissingSnapshots();
    return () => {
      cancelled = true;
    };
  }, [requests, sourceWarehouseId, variantSnapshotById]);

  const filteredRequests = useMemo(() => {
    const normalized = listSearch.trim().toLocaleLowerCase('uz-UZ');
    const fromBoundary = fromDate ? new Date(`${fromDate}T00:00:00`) : null;
    const toBoundary = toDate ? new Date(`${toDate}T23:59:59.999`) : null;
    return requests.filter((request) => {
      const matchTab =
        activeRequestTab === 'cancelled'
          ? request.status === 'cancelled' || request.status === 'rejected'
          : activeRequestTab === 'fulfilled'
            ? request.status === 'fulfilled' || request.status === 'delivered'
          : request.status === activeRequestTab;
      if (!matchTab) return false;

      if (fromBoundary || toBoundary) {
        const requestedAt = new Date(request.requestedAt);
        if (fromBoundary && requestedAt < fromBoundary) return false;
        if (toBoundary && requestedAt > toBoundary) return false;
      }

      if (!normalized) return true;
      const haystack = [
        request.requestNumber,
        formatDateTime(request.requestedAt),
        formatRequestStatus(request.status),
      ]
        .join(' ')
        .toLocaleLowerCase('uz-UZ');
      return haystack.includes(normalized);
    });
  }, [activeRequestTab, fromDate, listSearch, requests, toDate]);

  const canCancelRequest = (request: ReplenishmentRequestResponse) => request.status === 'submitted';

  const cancelRequest = async (request: ReplenishmentRequestResponse) => {
    if (!canCancelRequest(request)) return;
    setCancellingRequestId(request.id);
    setError('');
    try {
      const response = await fetch(
        `${gatewayApiBase()}/branch/replenishment-requests/${request.id}/reject`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ reason: 'Branch user cancelled request' }),
        },
      );
      if (!response.ok) {
        setError("So'rovni bekor qilib bo'lmadi");
        return;
      }
      const payload = await readJson(response);
      const updated = toObject<ReplenishmentRequestResponse>(payload);
      if (updated?.id) {
        setRequests((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      } else {
        setRequests((prev) =>
          prev.map((item) => (item.id === request.id ? { ...item, status: 'rejected' } : item)),
        );
      }
    } catch {
      setError("So'rovni bekor qilib bo'lmadi");
    } finally {
      setCancellingRequestId(null);
      setOpenActionsMenu(null);
    }
  };

  const getRequestTotalQuantity = (request: ReplenishmentRequestResponse) =>
    request.lines?.reduce((sum, line) => sum + toNumber(line.requestedQuantity), 0) ?? 0;

  const getRequestTotalAmount = (request: ReplenishmentRequestResponse) =>
    request.lines?.reduce((sum, line) => {
      const unitPrice = variantSnapshotById[line.bookVariantId]?.unitPrice ?? 0;
      return sum + toNumber(line.requestedQuantity) * unitPrice;
    }, 0) ?? 0;

  return {
    activeRequestTab,
    cancelRequest,
    canCancelRequest,
    cancellingRequestId,
    error,
    filteredRequests,
    fromDate,
    getRequestTotalAmount,
    getRequestTotalQuantity,
    listSearch,
    loading,
    openActionsMenu,
    requests,
    setActiveRequestTab,
    setFromDate,
    setListSearch,
    setOpenActionsMenu,
    setRequests,
    setToDate,
    toDate,
  };
}
