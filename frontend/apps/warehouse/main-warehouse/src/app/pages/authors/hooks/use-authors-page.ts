import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  normalizeApiBaseUrl,
  parseList,
} from '../../books/create/utils/inventory-add-book.shared';
import {
  loadInventoryRows,
  type InventoryListRow,
} from '../../books/services/inventory-data.api';
import type { AuthorRow, AuthorTopFilter, DeleteBlockedInfo } from '../types/authors.types';

type ErrorPayload = { message?: string | string[] } | null;

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

function isNetworkErrorMessage(message: string) {
  const normalized = message.toLowerCase();
  return (
    normalized.includes('failed to fetch') ||
    normalized.includes('network') ||
    normalized.includes('load failed') ||
    normalized.includes('connection') ||
    normalized.includes('timeout')
  );
}

export function useAuthorsPage() {
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [topFilter, setTopFilter] = useState<AuthorTopFilter>('all');
  const [rows, setRows] = useState<AuthorRow[]>([]);
  const [books, setBooks] = useState<InventoryListRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newAuthorName, setNewAuthorName] = useState('');
  const [newAuthorDescription, setNewAuthorDescription] = useState('');
  const [newAuthorImageUrl, setNewAuthorImageUrl] = useState('');
  const [newAuthorImageFile, setNewAuthorImageFile] = useState<File | null>(null);
  const [selectedAuthor, setSelectedAuthor] = useState<AuthorRow | null>(null);
  const [editTarget, setEditTarget] = useState<AuthorRow | null>(null);
  const [editAuthorName, setEditAuthorName] = useState('');
  const [editAuthorDescription, setEditAuthorDescription] = useState('');
  const [editAuthorIsTop, setEditAuthorIsTop] = useState(false);
  const [editAuthorImageUrl, setEditAuthorImageUrl] = useState('');
  const [editAuthorImageFile, setEditAuthorImageFile] = useState<File | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AuthorRow | null>(null);
  const [deleteBlocked, setDeleteBlocked] = useState<DeleteBlockedInfo>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [topUpdatingIds, setTopUpdatingIds] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(() => {
    const value = Number(searchParams.get('page'));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });

  const readErrorMessage = async (response: Response) => {
    const payload = (await response.json().catch(() => null)) as ErrorPayload;
    if (!payload?.message) return 'Saqlashda xatolik yuz berdi';
    return Array.isArray(payload.message) ? payload.message[0] ?? 'Saqlashda xatolik yuz berdi' : payload.message;
  };

  const load = async (withLoading = true) => {
    if (withLoading) setIsLoading(true);
    setLoadError(null);
    try {
      const [authorsResponse, bookRows] = await Promise.all([
        fetch(`${normalizeApiBaseUrl()}/authors`, { credentials: 'include' }),
        loadInventoryRows('book'),
      ]);
      if (!authorsResponse.ok) {
        const message = 'Mualliflar roʻyxatini yuklab bo‘lmadi';
        setRows([]);
        setBooks([]);
        setLoadError({ type: 'unknown', message });
        return;
      }
      const payload = authorsResponse.ok ? await authorsResponse.json().catch(() => null) : null;
      const parsedAuthors = parseList<AuthorRow>(payload);
      const normalizedAuthorBookCount = new Map<string, number>();
      for (const book of bookRows) {
        const normalizedAuthor = String(book.author ?? '').trim().toLowerCase();
        if (!normalizedAuthor) continue;
        normalizedAuthorBookCount.set(normalizedAuthor, (normalizedAuthorBookCount.get(normalizedAuthor) ?? 0) + 1);
      }
      setRows(parsedAuthors.map((author) => {
        const normalizedName = String(author.name ?? '').trim().toLowerCase();
        return { ...author, linkedBooksCount: normalizedAuthorBookCount.get(normalizedName) ?? 0 };
      }));
      setBooks(bookRows);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Mualliflar roʻyxatini yuklab bo‘lmadi';
      setRows([]);
      setBooks([]);
      setLoadError({
        type: isNetworkErrorMessage(message) ? 'network' : 'unknown',
        message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  useEffect(
    () => () => {
      if (newAuthorImageUrl) URL.revokeObjectURL(newAuthorImageUrl);
      if (editAuthorImageFile && editAuthorImageUrl.startsWith('blob:')) URL.revokeObjectURL(editAuthorImageUrl);
    },
    [editAuthorImageFile, editAuthorImageUrl, newAuthorImageUrl],
  );

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const byTop = topFilter === 'all' ? rows : rows.filter((row) => (topFilter === 'top' ? row.isTop : !row.isTop));
    if (!normalized) return byTop;
    return byTop.filter((row) =>
      [row.name, row.description ?? ''].some((value) => String(value).toLowerCase().includes(normalized)),
    );
  }, [query, rows, topFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [query, rows, topFilter]);

  const pageInUrl = searchParams.get('page');
  useEffect(() => {
    const desired = currentPage > 1 ? String(currentPage) : null;
    if ((pageInUrl ?? null) === desired) return;
    const next = new URLSearchParams(searchParams);
    if (desired) next.set('page', desired);
    else next.delete('page');
    setSearchParams(next, { replace: true });
  }, [currentPage, pageInUrl, searchParams, setSearchParams]);

  const actualLinkedBooks = useMemo(() => {
    if (!selectedAuthor) return [];
    const normalizedName = selectedAuthor.name.trim().toLowerCase();
    return books.filter((row) => String(row.author ?? '').trim().toLowerCase() === normalizedName);
  }, [books, selectedAuthor]);

  const closeCreateModal = () => {
    setIsCreateOpen(false);
    setNewAuthorName('');
    setNewAuthorDescription('');
    setNewAuthorImageFile(null);
    if (newAuthorImageUrl) URL.revokeObjectURL(newAuthorImageUrl);
    setNewAuthorImageUrl('');
  };

  const openEditModal = (author: AuthorRow) => {
    if (editAuthorImageFile && editAuthorImageUrl.startsWith('blob:')) URL.revokeObjectURL(editAuthorImageUrl);
    setEditTarget(author);
    setEditAuthorName(author.name ?? '');
    setEditAuthorDescription(author.description ?? '');
    setEditAuthorIsTop(Boolean(author.isTop));
    setEditAuthorImageUrl(author.imageUrl ?? '');
    setEditAuthorImageFile(null);
  };

  const closeEditModal = () => {
    if (editAuthorImageFile && editAuthorImageUrl.startsWith('blob:')) URL.revokeObjectURL(editAuthorImageUrl);
    setEditTarget(null);
    setEditAuthorName('');
    setEditAuthorDescription('');
    setEditAuthorIsTop(false);
    setEditAuthorImageUrl('');
    setEditAuthorImageFile(null);
  };

  const uploadAuthorImage = async (name: string, file: File) => {
    const formData = new FormData();
    formData.set('authorName', name);
    formData.set('image', file);
    const response = await fetch(`${normalizeApiBaseUrl()}/authors/upload-image`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    if (!response.ok) {
      toast.error(await readErrorMessage(response));
      return null;
    }
    const payload = (await response.json().catch(() => null)) as { imageUrl?: string } | null;
    return String(payload?.imageUrl ?? '').trim() || '';
  };

  return {
    query,
    setQuery,
    topFilter,
    setTopFilter,
    rows,
    filteredRows,
    books,
    isLoading,
    loadError,
    isCreateOpen,
    setIsCreateOpen,
    newAuthorName,
    setNewAuthorName,
    newAuthorDescription,
    setNewAuthorDescription,
    newAuthorImageUrl,
    setNewAuthorImageUrl,
    newAuthorImageFile,
    setNewAuthorImageFile,
    selectedAuthor,
    setSelectedAuthor,
    editTarget,
    editAuthorName,
    setEditAuthorName,
    editAuthorDescription,
    setEditAuthorDescription,
    editAuthorIsTop,
    setEditAuthorIsTop,
    editAuthorImageUrl,
    setEditAuthorImageUrl,
    editAuthorImageFile,
    setEditAuthorImageFile,
    isSavingEdit,
    setIsSavingEdit,
    deleteTarget,
    setDeleteTarget,
    deleteBlocked,
    setDeleteBlocked,
    isDeleting,
    setIsDeleting,
    topUpdatingIds,
    setTopUpdatingIds,
    currentPage,
    setCurrentPage,
    actualLinkedBooks,
    load,
    retryLoad: () => void load(true),
    readErrorMessage,
    closeCreateModal,
    openEditModal,
    closeEditModal,
    uploadAuthorImage,
  };
}
