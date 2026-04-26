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
import type { DeleteBlockedInfo, PublisherRow } from '../types/publishers.types';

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

export function usePublishersPage() {
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [rows, setRows] = useState<PublisherRow[]>([]);
  const [inventoryRows, setInventoryRows] = useState<InventoryListRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newPublisherName, setNewPublisherName] = useState('');
  const [newPublisherDescription, setNewPublisherDescription] = useState('');
  const [newPublisherImageUrl, setNewPublisherImageUrl] = useState('');
  const [newPublisherImageFile, setNewPublisherImageFile] = useState<File | null>(
    null,
  );
  const [selectedPublisher, setSelectedPublisher] = useState<PublisherRow | null>(
    null,
  );
  const [editTarget, setEditTarget] = useState<PublisherRow | null>(null);
  const [editPublisherName, setEditPublisherName] = useState('');
  const [editPublisherDescription, setEditPublisherDescription] = useState('');
  const [editPublisherImageUrl, setEditPublisherImageUrl] = useState('');
  const [editPublisherImageFile, setEditPublisherImageFile] = useState<File | null>(
    null,
  );
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PublisherRow | null>(null);
  const [deleteBlocked, setDeleteBlocked] = useState<DeleteBlockedInfo>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentPage, setCurrentPage] = useState(() => {
    const value = Number(searchParams.get('page'));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });

  const readErrorMessage = async (response: Response) => {
    const payload = (await response.json().catch(() => null)) as ErrorPayload;
    if (!payload?.message) return 'Saqlashda xatolik yuz berdi';
    return Array.isArray(payload.message)
      ? (payload.message[0] ?? 'Saqlashda xatolik yuz berdi')
      : payload.message;
  };

  const load = async (withLoading = true) => {
    if (withLoading) setIsLoading(true);
    setLoadError(null);
    try {
      const [publishersResponse, bookRows, productRows] = await Promise.all([
        fetch(`${normalizeApiBaseUrl()}/publishers`, { credentials: 'include' }),
        loadInventoryRows('book'),
        loadInventoryRows('product'),
      ]);
      if (!publishersResponse.ok) {
        const message = "Nashriyotlar ro'yxatini yuklab bo'lmadi";
        setRows([]);
        setInventoryRows([]);
        setLoadError({ type: 'unknown', message });
        return;
      }

      const mergedRows = [...bookRows, ...productRows];
      const payload = await publishersResponse.json().catch(() => null);
      const parsedPublishers = parseList<PublisherRow>(payload);
      const normalizedPublisherCount = new Map<string, number>();
      for (const item of mergedRows) {
        const normalizedPublisher = String(item.publisher ?? '').trim().toLowerCase();
        if (!normalizedPublisher) continue;
        normalizedPublisherCount.set(
          normalizedPublisher,
          (normalizedPublisherCount.get(normalizedPublisher) ?? 0) + 1,
        );
      }

      setRows(
        parsedPublishers.map((publisher) => {
          const normalizedName = String(publisher.name ?? '').trim().toLowerCase();
          return {
            ...publisher,
            linkedItemsCount: normalizedPublisherCount.get(normalizedName) ?? 0,
          };
        }),
      );
      setInventoryRows(mergedRows);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Nashriyotlar ro'yxatini yuklab bo'lmadi";
      setRows([]);
      setInventoryRows([]);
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
      if (newPublisherImageUrl) URL.revokeObjectURL(newPublisherImageUrl);
      if (editPublisherImageFile && editPublisherImageUrl.startsWith('blob:')) {
        URL.revokeObjectURL(editPublisherImageUrl);
      }
    },
    [editPublisherImageFile, editPublisherImageUrl, newPublisherImageUrl],
  );

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return rows;
    return rows.filter((row) =>
      [row.name, row.description ?? ''].some((value) =>
        String(value).toLowerCase().includes(normalized),
      ),
    );
  }, [query, rows]);

  useEffect(() => {
    setCurrentPage(1);
  }, [query, rows]);

  const pageInUrl = searchParams.get('page');
  useEffect(() => {
    const desired = currentPage > 1 ? String(currentPage) : null;
    if ((pageInUrl ?? null) === desired) return;
    const next = new URLSearchParams(searchParams);
    if (desired) next.set('page', desired);
    else next.delete('page');
    setSearchParams(next, { replace: true });
  }, [currentPage, pageInUrl, searchParams, setSearchParams]);

  const actualLinkedItems = useMemo(() => {
    if (!selectedPublisher) return [];
    const normalizedName = selectedPublisher.name.trim().toLowerCase();
    return inventoryRows.filter(
      (row) => String(row.publisher ?? '').trim().toLowerCase() === normalizedName,
    );
  }, [inventoryRows, selectedPublisher]);

  const closeCreateModal = () => {
    setIsCreateOpen(false);
    setNewPublisherName('');
    setNewPublisherDescription('');
    setNewPublisherImageFile(null);
    if (newPublisherImageUrl) URL.revokeObjectURL(newPublisherImageUrl);
    setNewPublisherImageUrl('');
  };

  const openEditModal = (publisher: PublisherRow) => {
    if (editPublisherImageFile && editPublisherImageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(editPublisherImageUrl);
    }
    setEditTarget(publisher);
    setEditPublisherName(publisher.name ?? '');
    setEditPublisherDescription(publisher.description ?? '');
    setEditPublisherImageUrl(publisher.imageUrl ?? '');
    setEditPublisherImageFile(null);
  };

  const closeEditModal = () => {
    if (editPublisherImageFile && editPublisherImageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(editPublisherImageUrl);
    }
    setEditTarget(null);
    setEditPublisherName('');
    setEditPublisherDescription('');
    setEditPublisherImageUrl('');
    setEditPublisherImageFile(null);
  };

  const uploadPublisherImage = async (name: string, file: File) => {
    const formData = new FormData();
    formData.set('publisherName', name);
    formData.set('image', file);
    const response = await fetch(`${normalizeApiBaseUrl()}/publishers/upload-image`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    if (!response.ok) {
      toast.error(await readErrorMessage(response));
      return null;
    }
    const payload = (await response.json().catch(() => null)) as
      | { imageUrl?: string }
      | null;
    return String(payload?.imageUrl ?? '').trim() || '';
  };

  return {
    query,
    setQuery,
    rows,
    filteredRows,
    inventoryRows,
    isLoading,
    loadError,
    isCreateOpen,
    setIsCreateOpen,
    newPublisherName,
    setNewPublisherName,
    newPublisherDescription,
    setNewPublisherDescription,
    newPublisherImageUrl,
    setNewPublisherImageUrl,
    newPublisherImageFile,
    setNewPublisherImageFile,
    selectedPublisher,
    setSelectedPublisher,
    editTarget,
    editPublisherName,
    setEditPublisherName,
    editPublisherDescription,
    setEditPublisherDescription,
    editPublisherImageUrl,
    setEditPublisherImageUrl,
    editPublisherImageFile,
    setEditPublisherImageFile,
    isSavingEdit,
    setIsSavingEdit,
    deleteTarget,
    setDeleteTarget,
    deleteBlocked,
    setDeleteBlocked,
    isDeleting,
    setIsDeleting,
    currentPage,
    setCurrentPage,
    actualLinkedItems,
    load,
    retryLoad: () => void load(true),
    readErrorMessage,
    closeCreateModal,
    openEditModal,
    closeEditModal,
    uploadPublisherImage,
  };
}
