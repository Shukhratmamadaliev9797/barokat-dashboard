import { useEffect, useMemo, useState } from 'react';
import type {
  ReplenishmentRequestResponse,
  RequestListTabKey,
  VariantSnapshot,
} from '../types/branch-replenishment-requests.types';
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

export function useBranchReplenishmentRequestsList(primaryBranchId: number | null) {
  const [requests, setRequests] = useState<ReplenishmentRequestResponse[]>([]);
  const [variantSnapshotById, setVariantSnapshotById] = useState<
    Record<number, VariantSnapshot>
  >({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [listSearch, setListSearch] = useState('');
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
        missingIds.map(async (id) => [id, await fetchVariantSnapshot(id)] as const),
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
  }, [requests, variantSnapshotById]);

  const filteredRequests = useMemo(() => {
    const normalized = listSearch.trim().toLocaleLowerCase('uz-UZ');
    return requests.filter((request) => {
      const matchTab =
        activeRequestTab === 'cancelled'
          ? request.status === 'cancelled' || request.status === 'rejected'
          : request.status === activeRequestTab;
      if (!matchTab) return false;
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
  }, [activeRequestTab, listSearch, requests]);

  const cancelRequest = async (request: ReplenishmentRequestResponse) => {
    if (request.status !== 'submitted') return;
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
      setRequests((prev) =>
        prev.map((item) =>
          item.id === request.id ? updated ?? { ...item, status: 'rejected' } : item,
        ),
      );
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
    cancellingRequestId,
    error,
    filteredRequests,
    getRequestTotalAmount,
    getRequestTotalQuantity,
    listSearch,
    loading,
    openActionsMenu,
    requests,
    setActiveRequestTab,
    setError,
    setListSearch,
    setOpenActionsMenu,
    setRequests,
  };
}
