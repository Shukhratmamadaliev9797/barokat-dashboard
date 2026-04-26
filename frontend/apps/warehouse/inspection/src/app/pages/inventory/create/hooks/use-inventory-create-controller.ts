import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useToast } from '@frontend-nx2/ui';
import {
  cancelInventoryDocument,
  confirmInventoryDocument,
  createInventoryDocument,
  fetchCurrentWarehouseInventory,
  fetchInventoryDocument,
  fetchInventoryDocuments,
  InventoryApiError,
  updateInventoryDocument,
} from '../../services/inventory.api';
import { useInventoryCreateSearch } from './use-inventory-create-search';
import type { DraftLine } from '../types/inventory-create.types';
import type {
  InventoryDocument,
  InventoryDocumentStatus,
} from '../../types/inventory.types';
import {
  applyCounted,
  calculateSummary,
  calculateTableTotals,
  createEmptyLine,
  defaultDateTimeLocal,
} from '../utils/inventory-create.utils';

type NotesForm = { notes: string };

export function useInventoryCreateController() {
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const lineCounterRef = useRef(2);
  const countedAt = useMemo(() => defaultDateTimeLocal(), []);
  const notesForm = useForm<NotesForm>({ defaultValues: { notes: '' } });

  const [lines, setLines] = useState<DraftLine[]>(() => [createEmptyLine(1)]);
  const [isSaving, setIsSaving] = useState(false);
  const [document, setDocument] = useState<InventoryDocument | null>(null);
  const [statusActionLoading, setStatusActionLoading] =
    useState<InventoryDocumentStatus | null>(null);
  const [needsForceConfirm, setNeedsForceConfirm] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [savedFingerprint, setSavedFingerprint] = useState<string>('');
  const [allowedVariantIds, setAllowedVariantIds] = useState<Set<number>>(new Set());

  const selectedLines = useMemo(
    () => lines.filter((line): line is DraftLine & { bookVariantId: number } => Number(line.bookVariantId) > 0),
    [lines],
  );

  const summary = useMemo(() => calculateSummary(lines), [lines]);
  const tableTotals = useMemo(() => calculateTableTotals(lines), [lines]);

  const currentUserName = useMemo(() => {
    const fullName = [currentUser?.name, currentUser?.surname]
      .map((item: unknown) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');

    return fullName || String(currentUser?.username ?? '').trim() || 'Aniqlanmagan';
  }, [currentUser]);

  const countedAtLabel = useMemo(() => {
    const date = new Date(countedAt);
    return Number.isNaN(date.getTime()) ? countedAt : date.toLocaleString('uz-UZ');
  }, [countedAt]);

  const currentStatus = document?.status;
  const watchedNotes = notesForm.watch('notes');
  const draftFingerprint = useMemo(
    () =>
      JSON.stringify({
        notes: String(watchedNotes ?? '').trim(),
        lines: lines.map((line) => ({
          bookVariantId: Number(line.bookVariantId ?? 0),
          countedQuantity: Number(line.countedQuantity ?? 0),
        })),
      }),
    [lines, watchedNotes],
  );
  const hasUnsavedChanges =
    currentStatus === 'in_progress' && savedFingerprint !== draftFingerprint;

  useEffect(() => {
    let isCancelled = false;

    const restoreActiveInventory = async () => {
      try {
        const list = await fetchInventoryDocuments({
          page: 1,
          limit: 1,
          status: 'in_progress',
        });
        const activeId = Number(list.data?.[0]?.id ?? 0);
        if (!Number.isInteger(activeId) || activeId <= 0) return;

        const activeDoc = await fetchInventoryDocument(activeId);
        if (isCancelled) return;

        setDocument(activeDoc);
        notesForm.reset({ notes: activeDoc.notes ?? '' });

        if (activeDoc.lines?.length) {
          setLines(
            activeDoc.lines.map((line, index) => ({
              localId: index + 1,
              bookVariantId: Number(line.bookVariantId),
              search: line.title ?? '',
              code: line.code ?? '',
              title: line.title ?? '',
              lotNumber: '',
              unit: line.unit ?? '',
              systemQuantity: Number(line.systemQuantity ?? 0),
              incomingCount: 0,
              countedQuantity: Number(line.countedQuantity ?? 0),
              differenceQuantity: Number(line.differenceQuantity ?? 0),
              unitCost: String(line.unitCost ?? '0.00'),
              differenceAmount: String(line.differenceAmount ?? '0.00'),
            })),
          );
          lineCounterRef.current = activeDoc.lines.length + 1;
        }
        setLastSavedAt(
          activeDoc.lastRecheckAt ??
            activeDoc.snapshotTakenAt ??
            activeDoc.inProgressStartedAt ??
            activeDoc.createdAt ??
            new Date().toISOString(),
        );
      } catch {
        // best-effort restore only
      }
    };

    void restoreActiveInventory();
    return () => {
      isCancelled = true;
    };
  }, [notesForm]);

  useEffect(() => {
    let isCancelled = false;
    const loadAllowedVariantIds = async () => {
      try {
        const rows = await fetchCurrentWarehouseInventory();
        if (isCancelled) return;
        setAllowedVariantIds(new Set(rows.map((row) => Number(row.bookVariantId))));
      } catch {
        if (isCancelled) return;
        setAllowedVariantIds(new Set());
      }
    };

    void loadAllowedVariantIds();
    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (currentStatus === 'in_progress' && savedFingerprint.length === 0) {
      setSavedFingerprint(draftFingerprint);
    }
  }, [currentStatus, draftFingerprint, savedFingerprint.length]);

  const addLine = () => {
    setLines((prev) => [...prev, createEmptyLine(lineCounterRef.current)]);
    lineCounterRef.current += 1;
  };

  const removeLine = (localId: number) => {
    setLines((prev) => prev.filter((line) => line.localId !== localId));
  };

  const updateCounted = (localId: number, counted: number) => {
    setLines((prev) =>
      prev.map((item) =>
        item.localId === localId ? applyCounted(item, counted) : item,
      ),
    );
  };

  const buildRequestBody = (options?: { requireLines?: boolean }) => {
    const requireLines = options?.requireLines ?? true;
    const countedAtDate = new Date(countedAt);
    if (Number.isNaN(countedAtDate.getTime())) {
      toast.error("Inventarizatsiya sanasi noto'g'ri");
      return null;
    }

    const mappedLines = selectedLines.map((line) => ({
      bookVariantId: line.bookVariantId,
      systemQuantity: Number(line.systemQuantity ?? 0),
      countedQuantity: Number(line.countedQuantity ?? 0),
    }));

    const hasAllowedVariants = allowedVariantIds.size > 0;
    const filteredLines = hasAllowedVariants
      ? mappedLines.filter((line) => allowedVariantIds.has(Number(line.bookVariantId)))
      : mappedLines;

    if (hasAllowedVariants && filteredLines.length < mappedLines.length) {
      const removed = mappedLines.length - filteredLines.length;
      toast.error(
        `${removed} ta satr ombor inventarida topilmadi va saqlashdan chiqarib tashlandi`,
      );
    }

    if (requireLines && filteredLines.length === 0) {
      toast.error("Kamida bitta ombor inventaridagi mahsulot satri tanlang");
      return null;
    }

    return {
      countedAt: countedAtDate.toISOString(),
      notes: notesForm.getValues('notes').trim() || undefined,
      lines: filteredLines.length > 0 ? filteredLines : undefined,
    } as const;
  };

  const persistDocument = async (options?: { requireLines?: boolean }) => {
    const payload = buildRequestBody(options);
    if (!payload) return null;

    setIsSaving(true);
    try {
      let nextDoc: InventoryDocument;
      if (!document) {
        nextDoc = await createInventoryDocument(payload);
      } else if (document.status === 'in_progress') {
        nextDoc = await updateInventoryDocument({
          id: document.id,
          countedAt: payload.countedAt,
          notes: payload.notes,
          lines: payload.lines,
        });
      } else {
        nextDoc = document;
      }
      setDocument(nextDoc);
      setSavedFingerprint(draftFingerprint);
      setLastSavedAt(new Date().toISOString());
      return nextDoc;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Saqlashda xatolik yuz berdi',
      );
      return null;
    } finally {
      setIsSaving(false);
    }
  };

  const changeStatus = async (
    targetStatus: InventoryDocumentStatus,
  ): Promise<boolean> => {
    setStatusActionLoading(targetStatus);
    try {
      const inProgressDoc = await persistDocument({
        requireLines: targetStatus === 'confirmed',
      });
      if (!inProgressDoc) return false;

      if (targetStatus === 'in_progress') {
        if (inProgressDoc.status === 'in_progress') {
          toast.success('Inventarizatsiya allaqachon boshlandi');
          return true;
        }
        toast.error(`Bu holatdan davom ettirib bo'lmaydi: ${inProgressDoc.status}`);
        return false;
      }

      if (targetStatus === 'confirmed') {
        if (inProgressDoc.status !== 'in_progress') {
          toast.error(`Tasdiqlab bo'lmaydi. Joriy holat: ${inProgressDoc.status}`);
          return false;
        }
        try {
          const confirmed = await confirmInventoryDocument(inProgressDoc.id, {
            force: needsForceConfirm,
          });
          setDocument(confirmed);
          setNeedsForceConfirm(false);
          toast.success('CONFIRMED holatiga o‘tdi');
          return true;
        } catch (error) {
          if (
            error instanceof InventoryApiError &&
            error.status === 409 &&
            typeof error.payload === 'object' &&
            error.payload !== null &&
            'code' in error.payload &&
            (error.payload as { code?: string }).code ===
              'INVENTORY_RECHECK_REQUIRED'
          ) {
            setNeedsForceConfirm(true);
            const confirmed = await confirmInventoryDocument(inProgressDoc.id, {
              force: true,
            });
            setDocument(confirmed);
            setNeedsForceConfirm(false);
            toast.success(
              "Qoldiq o'zgargan edi, oxirgi holat bilan avtomatik tasdiqlandi.",
            );
            return true;
          }
          throw error;
        }
      }

      if (targetStatus === 'cancelled') {
        if (inProgressDoc.status === 'confirmed') {
          toast.error("Tasdiqlangan hujjatni bekor qilib bo'lmaydi");
          return false;
        }
        if (inProgressDoc.status === 'cancelled') {
          toast.success('Hujjat allaqachon bekor qilingan');
          return true;
        }
        const cancelled = await cancelInventoryDocument(inProgressDoc.id);
        setDocument(cancelled);
        setNeedsForceConfirm(false);
        toast.success('CANCELLED holatiga o‘tdi');
        return true;
      }
      return false;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Statusni o‘zgartirishda xatolik',
      );
      return false;
    } finally {
      setStatusActionLoading(null);
    }
  };

  const saveDraft = async () => {
    if (currentStatus !== 'in_progress') {
      toast.error("Avval reviziyani boshlang, keyin ma'lumotlarni yangilang");
      return;
    }
    const saved = await persistDocument({ requireLines: false });
    if (saved) {
      toast.success("Ma'lumotlar yangilandi");
    }
  };

  const search = useInventoryCreateSearch({ lines, setLines });

  return {
    countedAtLabel,
    currentUserName,
    currentStatus,
    document,
    isSaving,
    statusActionLoading,
    hasUnsavedChanges,
    lastSavedAt,
    needsForceConfirm,
    lines,
    notesForm,
    summary,
    tableTotals,
    addLine,
    saveDraft,
    changeStatus,
    removeLine,
    updateCounted,
    ...search,
  };
}
