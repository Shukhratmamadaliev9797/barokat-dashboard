import { useNavigate } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterGrid,
  FilterInput,
  FilterResetButton,
  FilterSelect,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  IconOutlineButton,
  PageHeader,
  ThreeDotsDropdown,
  useToast,
} from '@frontend-nx2/ui';
import { useEffect, useMemo, useState } from 'react';
import { normalizeApiBaseUrl } from '../books/create/services/inventory-add-book.api';
import type { InfoListTableColumn } from '@frontend-nx2/ui';

type CollectionRow = {
  id: number;
  name: string;
  itemType: 'book' | 'product';
  startsAt?: string | null;
  endsAt?: string | null;
  isActiveNow: boolean;
  itemCount: number;
  createdAt: string;
};

type StatusFilter = 'all' | 'active' | 'inactive';

function formatDate(value?: string | null): string {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  const monthNames = [
    'Yanvar',
    'Fevral',
    'Mart',
    'Aprel',
    'May',
    'Iyun',
    'Iyul',
    'Avgust',
    'Sentabr',
    'Oktabr',
    'Noyabr',
    'Dekabr',
  ];
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDateRange(row: CollectionRow): string {
  const start = formatDate(row.startsAt);
  const end = formatDate(row.endsAt);
  if (start === '-' && end === '-') return "Doimiy";
  if (start !== '-' && end !== '-') return `${start} — ${end}`;
  if (start !== '-') return `${start} dan`;
  return `${end} gacha`;
}

function getCollectionBounds(row: CollectionRow): { start: number; end: number } {
  const start = row.startsAt ? new Date(row.startsAt).getTime() : Number.NEGATIVE_INFINITY;
  const end = row.endsAt ? new Date(row.endsAt).getTime() : Number.POSITIVE_INFINITY;
  return {
    start: Number.isFinite(start) ? start : Number.NEGATIVE_INFINITY,
    end: Number.isFinite(end) ? end : Number.POSITIVE_INFINITY,
  };
}

export function CollectionsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [rows, setRows] = useState<CollectionRow[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<null | { type: 'network' | 'generic'; message: string }>(null);
  const [nameFilter, setNameFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [deleteTarget, setDeleteTarget] = useState<CollectionRow | null>(null);
  const [toggleTarget, setToggleTarget] = useState<CollectionRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);

  const loadCollections = async (signal?: AbortSignal) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const response = await fetch(`${normalizeApiBaseUrl()}/book-collections`, {
        credentials: 'include',
        signal,
      });
      if (!response.ok) {
        throw new Error("Kolleksiyalar ro'yxatini yuklashda xatolik yuz berdi");
      }
      const payload = (await response.json().catch(() => [])) as CollectionRow[];
      setRows(Array.isArray(payload) ? payload : []);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      const message =
        error instanceof Error
          ? error.message
          : "Kolleksiyalar ro'yxatini yuklashda xatolik yuz berdi";
      const networkLike =
        error instanceof TypeError ||
        (error instanceof Error &&
          /Failed to fetch|NetworkError|Load failed/i.test(error.message));
      setRows([]);
      setLoadError({ type: networkLike ? 'network' : 'generic', message });
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void loadCollections(controller.signal);
    return () => controller.abort();
  }, []);

  const filteredRows = useMemo(() => {
    const normalizedName = nameFilter.trim().toLowerCase();
    const filterFrom = fromDate ? new Date(fromDate).getTime() : Number.NEGATIVE_INFINITY;
    const filterTo = toDate ? new Date(toDate).getTime() : Number.POSITIVE_INFINITY;
    const hasFrom = Number.isFinite(filterFrom);
    const hasTo = Number.isFinite(filterTo);

    return rows.filter((row) => {
      if (normalizedName && !row.name.toLowerCase().includes(normalizedName)) {
        return false;
      }

      if (statusFilter === 'active' && !row.isActiveNow) return false;
      if (statusFilter === 'inactive' && row.isActiveNow) return false;

      if (hasFrom || hasTo) {
        const { start, end } = getCollectionBounds(row);
        if (end < filterFrom || start > filterTo) return false;
      }

      return true;
    });
  }, [fromDate, nameFilter, rows, statusFilter, toDate]);

  const columns = useMemo<InfoListTableColumn<CollectionRow>[]>(
    () => [
      { key: 'name', header: 'Kolleksiya nomi' },
      {
        key: 'itemType',
        header: 'Turi',
        renderCell: (row: CollectionRow) => (row.itemType === 'product' ? 'Tovar' : 'Kitob'),
      },
      {
        key: 'dateRange',
        header: 'Davr',
        renderCell: (row: CollectionRow) => formatDateRange(row),
      },
      {
        key: 'status',
        header: 'Holat',
        renderCell: (row: CollectionRow) => {
          const isActive = row.isActiveNow;
          return (
            <span
              className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold"
              style={{
                color: isActive ? '#15803d' : '#b91c1c',
                borderColor: isActive ? 'rgba(21, 128, 61, 0.35)' : 'rgba(185, 28, 28, 0.35)',
                backgroundColor: isActive ? 'rgba(22, 163, 74, 0.12)' : 'rgba(220, 38, 38, 0.12)',
              }}
            >
              {isActive ? 'Faol' : 'Nofaol'}
            </span>
          );
        },
      },
      {
        key: 'itemCount',
        header: 'Mahsulotlar soni',
        align: 'right' as const,
        renderCell: (row: CollectionRow) => row.itemCount.toLocaleString('uz-UZ'),
      },
      {
        key: 'actions',
        header: 'Amallar',
        renderCell: (row: CollectionRow) => {
          return (
            <div onClick={(event) => event.stopPropagation()}>
              <ThreeDotsDropdown
                triggerAriaLabel={`collection-actions-${row.id}`}
                triggerClassName="h-8 w-8 rounded-md"
                items={[
                  {
                    key: 'edit',
                    label: 'Tahrirlash',
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    onClick: () => navigate(`/main-warehouse/collections/${row.id}/edit`),
                  },
                  {
                    key: 'toggle-status',
                    label: row.isActiveNow ? 'Nofaol qilish' : 'Faol qilish',
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="M12 3v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M6.4 6.4a8 8 0 1 0 11.2 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    ),
                    onClick: () => setToggleTarget(row),
                  },
                  {
                    key: 'hard-delete',
                    label: "O'chirish",
                    tone: 'danger',
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    ),
                    onClick: () => setDeleteTarget(row),
                  },
                ]}
              />
            </div>
          );
        },
      },
    ],
    [navigate],
  );

  const confirmHardDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const response = await fetch(
        `${normalizeApiBaseUrl()}/book-collections/${deleteTarget.id}/hard-delete`,
        {
          method: 'DELETE',
          credentials: 'include',
        },
      );
      if (!response.ok) {
        throw new Error("Kolleksiyani o'chirishda xatolik yuz berdi");
      }
      toast.success("Kolleksiya o'chirildi");
      setDeleteTarget(null);
      await loadCollections();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Kolleksiyani o'chirishda xatolik yuz berdi",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmToggleStatus = async () => {
    if (!toggleTarget) return;
    const toggledAt = new Date().toISOString();
    const nextIsActiveNow = !toggleTarget.isActiveNow;
    setIsTogglingStatus(true);
    try {
      const response = await fetch(
        `${normalizeApiBaseUrl()}/book-collections/${toggleTarget.id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(
            nextIsActiveNow
              ? { startsAt: toggledAt, endsAt: null }
              : { endsAt: toggledAt },
          ),
        },
      );
      if (!response.ok) {
        throw new Error("Kolleksiya holatini yangilashda xatolik yuz berdi");
      }
      toast.success(nextIsActiveNow ? 'Kolleksiya faollashtirildi' : 'Kolleksiya nofaollashtirildi');
      setToggleTarget(null);
      await loadCollections();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Kolleksiya holatini yangilashda xatolik yuz berdi",
      );
    } finally {
      setIsTogglingStatus(false);
    }
  };

  if (isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (loadError) {
    if (loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={() => void loadCollections()}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={loadError.message}
        onRetry={() => void loadCollections()}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Kolleksiyalar"
        description="Hafta tovarlari va mavsumiy kolleksiyalarni boshqaring."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Kolleksiyalar' },
        ]}
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 6.5C4 5.12 5.12 4 6.5 4H17.5C18.88 4 20 5.12 20 6.5V17.5C20 18.88 18.88 20 17.5 20H6.5C5.12 20 4 18.88 4 17.5V6.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 9h8M8 13h8M8 17h5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={
          <IconOutlineButton
            label="Kolleksiya yaratish"
            size="sm"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M4 6.5C4 5.12 5.12 4 6.5 4H17.5C18.88 4 20 5.12 20 6.5V17.5C20 18.88 18.88 20 17.5 20H6.5C5.12 20 4 18.88 4 17.5V6.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 12h8M12 8v8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            onClick={() => navigate('/main-warehouse/collections/create')}
          />
        }
      />

      <FilterContainer>
        <FilterGrid className="xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_220px_auto]">
          <FilterField label="Kolleksiya nomi">
            <FilterInput
              value={nameFilter}
              onChange={setNameFilter}
              placeholder="Kolleksiya nomi bo'yicha qidiring"
            />
          </FilterField>

          <DateRangePicker
            from={fromDate}
            to={toDate}
            onFromChange={setFromDate}
            onToChange={setToDate}
          />

          <FilterField label="Holati">
            <FilterSelect
              value={statusFilter}
              onChange={(value) => setStatusFilter(value as StatusFilter)}
              options={[
                { value: 'all', label: 'Barchasi' },
                { value: 'active', label: 'Faol' },
                { value: 'inactive', label: 'Nofaol' },
              ]}
            />
          </FilterField>

          <div className="flex items-end">
            <FilterResetButton
              ariaLabel="collections-filters-reset"
              onClick={() => {
                setNameFilter('');
                setFromDate('');
                setToDate('');
                setStatusFilter('all');
              }}
            />
          </div>
        </FilterGrid>
      </FilterContainer>

      <InfoListTable<CollectionRow>
        rows={filteredRows}
        columns={columns}
        rowKey={(row) => row.id}
        isLoading={false}
        pageSize={12}
        emptyLabel="Kolleksiyalar topilmadi"
        onRowClick={(row) => navigate(`/main-warehouse/collections/${row.id}`)}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null}
        isLoading={isDeleting}
        title="Kolleksiyani o'chirish"
        status="danger"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" kolleksiyasini o'chirmoqchimisiz?`
            : "Kolleksiyani o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          void confirmHardDelete();
        }}
      />

      <ArchiveConfirmModal
        isOpen={toggleTarget !== null}
        isLoading={isTogglingStatus}
        title={toggleTarget?.isActiveNow ? 'Kolleksiyani nofaol qilish' : 'Kolleksiyani faol qilish'}
        status="warning"
        message={
          (() => {
            if (!toggleTarget) return 'Holatni o‘zgartirmoqchimisiz?';
            const label = `"${toggleTarget.name}"`;
            const hasPeriod = Boolean(toggleTarget.startsAt || toggleTarget.endsAt);
            const isExpired = Boolean(
              toggleTarget.endsAt &&
                new Date(toggleTarget.endsAt).getTime() < Date.now(),
            );

            if (toggleTarget.isActiveNow) {
              return hasPeriod
                ? `${label} kolleksiyasini nofaol qilmoqchimisiz? Ogohlantirish: hozir nofaol qilsangiz, tugash vaqti hozirgi vaqtga belgilanadi.`
                : `${label} kolleksiyasini nofaol qilmoqchimisiz?`;
            }

            if (isExpired) {
              return `${label} kolleksiyasini faol qilmoqchimisiz? Ogohlantirish: faol qilsangiz, boshlanish vaqti hozirgi vaqtga belgilanadi. Tugash vaqtini tahrirlashda kiriting.`;
            }

            return `${label} kolleksiyasini faol qilmoqchimisiz?`;
          })()
        }
        cancelLabel="Bekor qilish"
        confirmLabel="Tasdiqlash"
        loadingLabel="Saqlanmoqda..."
        onClose={() => setToggleTarget(null)}
        onConfirm={() => {
          void confirmToggleStatus();
        }}
      />
    </section>
  );
}
