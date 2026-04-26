import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  OnlineCommentRow,
  ReviewStatus,
  ReviewTab,
} from '../online-comments.types';

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

type BackendComment = {
  id: number;
  bookId?: number;
  bookVariantId?: number | null;
  bookTitle?: string | null;
  authorName?: string | null;
  rating?: number | null;
  comment?: string;
  status?: ReviewStatus;
  rejectionReason?: string | null;
  createdAt?: string;
};

function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function mapComment(row: BackendComment): OnlineCommentRow {
  return {
    id: Number(row.id),
    bookId: Number(row.bookId ?? 0),
    bookVariantId: row.bookVariantId ?? null,
    bookTitle: row.bookTitle ? String(row.bookTitle).trim() : null,
    authorName: row.authorName?.trim() || 'Anonim',
    rating: typeof row.rating === 'number' ? row.rating : null,
    comment: row.comment?.trim() || '',
    status: row.status ?? 'pending',
    rejectionReason: row.rejectionReason ?? null,
    createdAt: row.createdAt || new Date().toISOString(),
  };
}

function statusForTab(tab: ReviewTab): ReviewStatus {
  if (tab === 'approved') return 'approved';
  if (tab === 'rejected') return 'rejected';
  return 'pending';
}

export function useOnlineCommentsPage() {
  const [activeTab, setActiveTab] = useState<ReviewTab>('pending');
  const [rows, setRows] = useState<OnlineCommentRow[]>([]);
  const [nameFilter, setNameFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadComments = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const status = statusForTab(activeTab);
      const url = `${gatewayApiBase()}/online-book-comments?status=${encodeURIComponent(status)}&take=100&skip=0`;
      const response = await fetch(url, { credentials: 'include' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const payload = await response.json().catch(() => null);
      setRows(toArray<BackendComment>(payload).map(mapComment));
    } catch {
      setRows([]);
      setLoadError("Sharhlarni yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    void loadComments();
  }, [loadComments]);

  const updateStatus = useCallback(
    async (id: number, status: ReviewStatus): Promise<boolean> => {
      setActionLoadingId(id);

      try {
        const response = await fetch(
          `${gatewayApiBase()}/online-book-comments/${id}/status`,
          {
            method: 'POST',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({ status }),
          },
        );

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await loadComments();
        return true;
      } catch {
        return false;
      } finally {
        setActionLoadingId(null);
      }
    },
    [loadComments],
  );

  const archiveComment = useCallback(
    async (id: number): Promise<boolean> => {
      setActionLoadingId(id);

      try {
        const response = await fetch(
          `${gatewayApiBase()}/online-book-comments/${id}/archive`,
          {
            method: 'POST',
            credentials: 'include',
            headers: {
              Accept: 'application/json',
            },
          },
        );

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await loadComments();
        return true;
      } catch {
        return false;
      } finally {
        setActionLoadingId(null);
      }
    },
    [loadComments],
  );

  const pendingCount = useMemo(
    () => rows.filter((row) => row.status === 'pending').length,
    [rows],
  );
  const approvedCount = useMemo(
    () => rows.filter((row) => row.status === 'approved').length,
    [rows],
  );
  const rejectedCount = useMemo(
    () => rows.filter((row) => row.status === 'rejected').length,
    [rows],
  );
  const filteredRows = useMemo(() => {
    const normalizedName = nameFilter.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesName = normalizedName
        ? row.authorName.toLowerCase().includes(normalizedName)
        : true;
      const matchesRating = ratingFilter
        ? String(row.rating ?? '') === ratingFilter
        : true;
      return matchesName && matchesRating;
    });
  }, [nameFilter, ratingFilter, rows]);

  return {
    activeTab,
    rows,
    filteredRows,
    nameFilter,
    ratingFilter,
    loading,
    actionLoadingId,
    loadError,
    pendingCount,
    approvedCount,
    rejectedCount,
    setActiveTab,
    setNameFilter,
    setRatingFilter,
    updateStatus,
    archiveComment,
    retryLoad: loadComments,
  };
}
