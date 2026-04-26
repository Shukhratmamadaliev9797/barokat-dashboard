import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import { fetchBranches, type BranchItem } from '../../../../services/branches.api';
import {
  deleteBranchWorker,
  fetchBranchWorkerHardDeleteCheck,
  fetchBranchWorkers,
  updateBranchWorker,
  type BranchWorkerHardDeleteCheckResponse,
  type BranchWorkerUser,
} from '../../../../services/branch-workers.api';

export function useBranchesWorkersList() {
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const [searchParams, setSearchParams] = useSearchParams();

  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [rows, setRows] = useState<BranchWorkerUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [detailsRow, setDetailsRow] = useState<BranchWorkerUser | null>(null);
  const [archiveRow, setArchiveRow] = useState<BranchWorkerUser | null>(null);
  const [archiving, setArchiving] = useState(false);
  const [deleteCheck, setDeleteCheck] = useState<BranchWorkerHardDeleteCheckResponse | null>(null);
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);
  const [terminateRow, setTerminateRow] = useState<BranchWorkerUser | null>(null);
  const [terminating, setTerminating] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState<number>(
    Number(searchParams.get('branchId') ?? 0),
  );
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const loadBranches = async () => {
      const data = await fetchBranches().catch(() => null);
      if (cancelled) return;
      if (data === null) {
        setBranches([]);
        setLoadError("Filliallar ro'yxatini yuklab bo'lmadi. Qayta urinib ko'ring.");
        return;
      }
      setBranches(data);
      setLoadError(null);
      if (selectedBranchId > 0) return;
      const first = data[0];
      if (!first?.id) return;
      setSelectedBranchId(first.id);
      setSearchParams({ branchId: String(first.id) }, { replace: true });
    };
    void loadBranches();
    return () => {
      cancelled = true;
    };
  }, [selectedBranchId, setSearchParams, reloadTick]);

  useEffect(() => {
    if (!selectedBranchId) {
      setRows([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const users = await fetchBranchWorkers(selectedBranchId).catch(() => null);
      if (cancelled) return;
      if (users === null) {
        setRows([]);
        setLoadError("Hodimlar ro'yxatini yuklab bo'lmadi. Qayta urinib ko'ring.");
      } else {
        setRows(users);
        setLoadError(null);
      }
      setLoading(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [selectedBranchId]);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return rows;
    return rows.filter((item) =>
      [item.username, item.name, item.surname, item.phoneNumber, item.role?.name]
        .join(' ')
        .toLowerCase()
        .includes(normalized),
    );
  }, [query, rows]);

  const requestDeleteCheck = (row: BranchWorkerUser) => {
    setArchiveRow(row);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(true);
    void fetchBranchWorkerHardDeleteCheck(row.id)
      .then((payload) => {
        setDeleteCheck(payload);
        setShowDeleteBlockedModal(!payload.canDelete);
      })
      .catch((loadError) => {
        setArchiveRow(null);
        setDeleteCheck(null);
        toastRef.current.error(
          loadError instanceof Error ? loadError.message : "O'chirish tekshiruvini olib bo'lmadi",
        );
      })
      .finally(() => setIsDeleteCheckLoading(false));
  };

  const terminateWorker = async () => {
    if (!terminateRow) return;
    setTerminating(true);
    const updated = await updateBranchWorker(terminateRow.id, {
      employmentStatus: 'terminated',
    });
    setTerminating(false);
    if (!updated) {
      toastRef.current.error("Hodimni ishdan bo'shatib bo'lmadi.");
      return;
    }
    setRows((prev) => prev.filter((item) => item.id !== terminateRow.id));
    setTerminateRow(null);
    toastRef.current.success("Hodim ishdan bo'shatildi");
  };

  const deleteWorker = async () => {
    if (!archiveRow) return;
    setArchiving(true);
    const result = await deleteBranchWorker(archiveRow.id);
    setArchiving(false);
    if (!result.ok) {
      toastRef.current.error(result.message ?? "Hodimni o'chirib bo'lmadi. Qayta urinib ko'ring.");
      return;
    }
    setRows((prev) => prev.filter((item) => item.id !== archiveRow.id));
    setArchiveRow(null);
    setDeleteCheck(null);
    setShowDeleteBlockedModal(false);
    setIsDeleteCheckLoading(false);
    toastRef.current.success("Hodim o'chirildi");
  };

  const closeDeleteFlow = () => {
    setArchiveRow(null);
    setDeleteCheck(null);
    setShowDeleteBlockedModal(false);
    setIsDeleteCheckLoading(false);
  };

  return {
    branches,
    rows,
    loading,
    loadError,
    query,
    setQuery,
    detailsRow,
    setDetailsRow,
    archiveRow,
    archiving,
    deleteCheck,
    isDeleteCheckLoading,
    showDeleteBlockedModal,
    terminateRow,
    setTerminateRow,
    terminating,
    selectedBranchId,
    setSelectedBranchId,
    filteredRows,
    requestDeleteCheck,
    terminateWorker,
    deleteWorker,
    closeDeleteFlow,
    setSearchParams,
    retryLoad: () => setReloadTick((prev) => prev + 1),
  };
}
