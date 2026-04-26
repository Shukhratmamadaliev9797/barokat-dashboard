import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  WorkerSearchModal,
  formatMoneyInputByCurrency,
  parseMoneyInputByCurrency,
  useToast,
} from '@frontend-nx2/ui';
import {
  createAdvancePayment,
  deleteAdvancePayment,
  fetchAdvancePayments,
  fetchAdvancePaymentSummary,
  fetchLoggedInUser,
  updateAdvancePayment,
} from '../services/system-access.api';
import type { AdvancePayment } from '../services/system-access.api';
import {
  AdvancePaymentFilters,
  AdvancePaymentDetailsModal,
  AdvancePaymentModal,
  AdvancePaymentPageHeader,
  AdvancePaymentTable,
} from './components';
import { useWorkerSearch } from './hooks';
import type {
  AdvancePaymentEntryType,
  AdvancePaymentTypeFilter,
  WorkerRow,
} from './types';

export function SystemAdvancePaymentPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState('Aniqlanmagan');
  const [workerId, setWorkerId] = useState<number | null>(null);
  const [workerName, setWorkerName] = useState('');
  const [workerSalary, setWorkerSalary] = useState(0);
  const [workerRemaining, setWorkerRemaining] = useState(0);
  const [amountInput, setAmountInput] = useState('');
  const [note, setNote] = useState('');
  const [entryType, setEntryType] = useState<AdvancePaymentEntryType>('advance');
  const [isSaving, setIsSaving] = useState(false);
  const [payments, setPayments] = useState<AdvancePayment[]>([]);
  const [tableLoading, setTableLoading] = useState(true);
  const [paymentSearchQuery, setPaymentSearchQuery] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] =
    useState<AdvancePaymentTypeFilter>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdvancePayment | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editingPaymentRow, setEditingPaymentRow] =
    useState<AdvancePayment | null>(null);
  const [detailsPaymentRow, setDetailsPaymentRow] =
    useState<AdvancePayment | null>(null);

  const {
    searchMode,
    setSearchMode,
    searchQuery,
    setSearchQuery,
    searchStatus,
    filteredSearchItems,
    resetSearch,
  } = useWorkerSearch(searchOpen);

  const nowLabel = useMemo(() => new Date().toLocaleString('ru-RU'), []);

  useEffect(() => {
    let cancelled = false;

    const loadCurrentUser = async () => {
      const me = await fetchLoggedInUser();
      if (!me || cancelled) return;
      const fullName = [me.name, me.surname]
        .map((item) => String(item ?? '').trim())
        .filter(Boolean)
        .join(' ');
      setCurrentUser(fullName || me.username || 'Aniqlanmagan');
    };

    void loadCurrentUser();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadPayments = async () => {
      setTableLoading(true);
      const rows = await fetchAdvancePayments();
      if (cancelled) return;
      setPayments(rows);
      setTableLoading(false);
    };

    void loadPayments();
    return () => {
      cancelled = true;
    };
  }, []);

  const advanceAmount = useMemo(
    () => parseMoneyInputByCurrency(String(amountInput || '')) || 0,
    [amountInput],
  );

  const currentRemainingSalary = useMemo(
    () => Number(workerRemaining || 0),
    [workerRemaining],
  );

  const payableSalary = useMemo(
    () => Number((currentRemainingSalary - advanceAmount).toFixed(2)),
    [currentRemainingSalary, advanceAmount],
  );

  const filteredPayments = useMemo(() => {
    const query = paymentSearchQuery.trim().toLowerCase();
    return payments.filter((row) => {
      const matchesName = query
        ? String(row.employeeName ?? '')
            .toLowerCase()
            .includes(query)
        : true;
      const matchesType =
        paymentTypeFilter === 'all' ? true : row.entryType === paymentTypeFilter;
      return matchesName && matchesType;
    });
  }, [payments, paymentSearchQuery, paymentTypeFilter]);

  const resetModal = () => {
    setWorkerId(null);
    setWorkerName('');
    setWorkerSalary(0);
    setWorkerRemaining(0);
    setAmountInput('');
    setNote('');
    setEntryType('advance');
    resetSearch();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPaymentRow(null);
    resetModal();
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const result = await deleteAdvancePayment(deleteTarget.id);
    setIsDeleting(false);

    if (!result.success) {
      toast.error(result.message || "To'lovni o'chirishda xatolik yuz berdi");
      return;
    }

    toast.success("To'lov o'chirildi");
    setPayments((prev) => prev.filter((row) => row.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleSubmit = () => {
    if (!workerId) {
      toast.warning('Hodim tanlang');
      return;
    }
    if (advanceAmount <= 0) {
      toast.warning("To'lanadigan miqdorni kiriting");
      return;
    }
    setIsSaving(true);
    const payload = {
      employeeId: workerId,
      amount: advanceAmount,
      entryType,
      paymentType: 'som',
      paymentDate: editingPaymentRow?.paymentDate || new Date().toISOString(),
      paidByUser: currentUser,
      note: note.trim() || undefined,
    } as const;
    const request = editingPaymentRow
      ? updateAdvancePayment(editingPaymentRow.id, payload)
      : createAdvancePayment(payload);

    void request
      .then((created) => {
        if (!created) {
          toast.error(
            editingPaymentRow
              ? "Hodim to'lovini tahrirlab bo'lmadi"
              : "Hodimga to'lovni saqlab bo'lmadi",
          );
          return;
        }
        setPayments((prev) => [
          created,
          ...prev.filter((row) => row.id !== (editingPaymentRow?.id ?? 0)),
        ]);
        toast.success(
          editingPaymentRow
            ? "Hodim to'lovi muvaffaqiyatli tahrirlandi"
            : "Hodimga to'lov muvaffaqiyatli saqlandi",
        );
        closeModal();
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  const handleEdit = (row: AdvancePayment) => {
    setEditingPaymentRow(row);
    setWorkerId(row.employeeId);
    setWorkerName(row.employeeName);
    setEntryType(row.entryType);
    setAmountInput(formatMoneyInputByCurrency(String(row.amount), 'UZS', 0));
    setNote(row.note ?? '');
    setWorkerSalary(Number(row.monthlySalarySnapshot ?? 0));
    setWorkerRemaining(
      Number(row.remainingSalarySnapshot ?? 0) + Number(row.amount ?? 0),
    );
    setIsModalOpen(true);
  };

  const handleDelete = (row: AdvancePayment) => {
    setDeleteTarget(row);
    toast.warning("O'chirishni tasdiqlang");
  };

  const handleActSverka = (row: AdvancePayment) => {
    navigate(`/main-warehouse/reports/worker-akt-sverka/${row.employeeId}`);
  };

  return (
    <section className="space-y-4">
      <AdvancePaymentPageHeader onCreate={() => setIsModalOpen(true)} />

      <AdvancePaymentFilters
        paymentSearchQuery={paymentSearchQuery}
        paymentTypeFilter={paymentTypeFilter}
        onSearchQueryChange={setPaymentSearchQuery}
        onTypeFilterChange={setPaymentTypeFilter}
        onReset={() => {
          setPaymentSearchQuery('');
          setPaymentTypeFilter('all');
        }}
      />

      <AdvancePaymentModal
        isOpen={isModalOpen}
        isSaving={isSaving}
        nowLabel={nowLabel}
        currentUser={currentUser}
        workerName={workerName}
        workerSalary={workerSalary}
        currentRemainingSalary={currentRemainingSalary}
        amountInput={amountInput}
        payableSalary={payableSalary}
        note={note}
        entryType={entryType}
        onClose={closeModal}
        onSubmit={handleSubmit}
        onOpenWorkerSearch={() => setSearchOpen(true)}
        onEntryTypeChange={setEntryType}
        onAmountInputChange={(value) =>
          setAmountInput(formatMoneyInputByCurrency(value, 'UZS', 0))
        }
        onNoteChange={setNote}
      />

      <WorkerSearchModal
        isOpen={searchOpen}
        query={searchQuery}
        mode={searchMode}
        status={searchStatus}
        items={filteredSearchItems}
        selectedId={workerId}
        onQueryChange={setSearchQuery}
        onModeChange={setSearchMode}
        onClose={() => setSearchOpen(false)}
        onSelect={(item: WorkerRow) => {
          setWorkerId(item.id);
          setWorkerName(item.name);
          setWorkerSalary(Number(item.monthlySalary ?? 0));
          setWorkerRemaining(Number(item.monthlySalary ?? 0));

          void fetchAdvancePaymentSummary(item.id, new Date().toISOString()).then(
            (summary) => {
              if (!summary) return;
              setWorkerSalary(Number(summary.monthlySalary ?? 0));
              setWorkerRemaining(Number(summary.remainingSalary ?? 0));
            },
          );

          setSearchOpen(false);
        }}
      />

      <AdvancePaymentTable
        rows={filteredPayments}
        isLoading={tableLoading}
        onView={(row) => {
          setDetailsPaymentRow(row);
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onActSverka={handleActSverka}
      />

      <AdvancePaymentDetailsModal
        isOpen={detailsPaymentRow !== null}
        row={detailsPaymentRow}
        onClose={() => setDetailsPaymentRow(null)}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onActSverka={handleActSverka}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null}
        isLoading={isDeleting}
        status="danger"
        title="To'lovni o'chirish"
        message="To'lov hard delete qilinadi va hisob-kitoblardan olib tashlanadi."
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => {
          if (isDeleting) return;
          setDeleteTarget(null);
        }}
        onConfirm={() => void confirmDelete()}
      />
    </section>
  );
}
