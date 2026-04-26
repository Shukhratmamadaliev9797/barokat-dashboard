import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterSelect,
  InfoModal,
  IconOutlineButton,
  InfoListTable,
  PageHeader,
  Typography,
  useToast,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import {
  fetchInventoryDocuments,
} from './services/inventory.api';
import type { InventoryDocumentListItem } from './types/inventory.types';

function getStatusBadge(status: InventoryDocumentListItem['status']) {
  if (status === 'in_progress') {
    return {
      label: 'Jarayonda',
      style: { borderColor: '#f59e0b', color: '#f59e0b' },
    };
  }
  if (status === 'confirmed') {
    return {
      label: 'Tasdiqlangan',
      style: { borderColor: '#22c55e', color: '#22c55e' },
    };
  }
  if (status === 'cancelled') {
    return {
      label: 'Bekor qilingan',
      style: { borderColor: '#ef4444', color: '#ef4444' },
    };
  }
  return {
    label: status,
    style: { borderColor: '#94a3b8', color: '#94a3b8' },
  };
}

export function InventoryPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'confirmed' | 'in_progress' | 'cancelled' | 'all'
  >('confirmed');
  const [isLoading, setIsLoading] = useState(true);
  const [rows, setRows] = useState<InventoryDocumentListItem[]>([]);
  const [isInProgressModalOpen, setIsInProgressModalOpen] = useState(false);
  const [activeInProgress, setActiveInProgress] =
    useState<InventoryDocumentListItem | null>(null);
  const [modalActionLoading, setModalActionLoading] = useState<'check' | null>(
    null,
  );

  const loadDocuments = async (
    selectedStatus: 'confirmed' | 'in_progress' | 'cancelled' | 'all',
  ) => {
    setIsLoading(true);
    try {
      const data = await fetchInventoryDocuments(
        selectedStatus === 'all' ? undefined : { status: selectedStatus },
      );
      setRows(data.data ?? []);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Ro'yxatni olishda xatolik yuz berdi";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadDocuments(statusFilter);
  }, [statusFilter]);

  const handleCreateClick = async () => {
    setModalActionLoading('check');
    try {
      const data = await fetchInventoryDocuments({
        page: 1,
        limit: 1,
        status: 'in_progress',
      });
      const active = data.data?.[0];
      if (!active) {
        navigate('/main-warehouse/inspection/inventory/yangi');
        return;
      }
      setActiveInProgress(active);
      setIsInProgressModalOpen(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Jarayondagi reviziyani tekshirishda xatolik yuz berdi";
      toast.error(message);
    } finally {
      setModalActionLoading(null);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const fromDate = dateFrom ? new Date(`${dateFrom}T00:00:00`) : null;
    const toDate = dateTo ? new Date(`${dateTo}T23:59:59.999`) : null;

    return rows.filter((row) => {
      const matchesQuery =
        !q ||
        [row.documentNumber, row.status, String(row.warehouseId)]
          .join(' ')
          .toLowerCase()
          .includes(q);
      if (!matchesQuery) return false;

      if (!fromDate && !toDate) return true;
      const countedAt = new Date(row.countedAt);
      if (Number.isNaN(countedAt.getTime())) return false;

      if (fromDate && countedAt < fromDate) return false;
      if (toDate && countedAt > toDate) return false;
      return true;
    });
  }, [rows, query, dateFrom, dateTo]);

  const columns: InfoListTableColumn<InventoryDocumentListItem>[] = [
    {
      key: 'countedAt',
      header: 'Sana',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {new Date(row.countedAt).toLocaleString('uz-UZ')}
        </Typography>
      ),
    },
    {
      key: 'documentNumber',
      header: 'Hujjat raqami',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.documentNumber}
        </Typography>
      ),
    },
    {
      key: 'lineCount',
      header: 'Satrlar',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.lineCount}
        </Typography>
      ),
    },
    {
      key: 'differenceQuantityTotal',
      header: 'Farq (miqdor)',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.differenceQuantityTotal}
        </Typography>
      ),
    },
    {
      key: 'differenceAmountTotal',
      header: 'Farq (summa)',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.differenceAmountTotal}
        </Typography>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      renderCell: (row) => {
        const badge = getStatusBadge(row.status);
        return (
          <span
            className="inline-flex rounded-full border px-2.5 py-1 text-xs font-medium"
            style={badge.style}
          >
            {badge.label}
          </span>
        );
      },
    },
  ];

  return (
    <section className="space-y-4">
      <PageHeader
        title="Inventarizatsiya"
        description="Inventarizatsiya hujjatlari ro'yxati va tafsilotlari."
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M4 5h16M4 12h16M4 19h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        }
        breadcrumbItems={[
          {
            label: 'Inspeksiya',
            onClick: () => navigate('/main-warehouse/inspection'),
          },
          {
            label: 'Inventarizatsiya',
            onClick: () => navigate('/main-warehouse/inspection/inventory'),
          },
        ]}
        action={
          <IconOutlineButton
            label="Yangi inventarizatsiya"
            size="sm"
            icon={<InventoryCreateIcon size={16} />}
            iconColor="var(--color-green)"
            disabled={modalActionLoading === 'check'}
            onClick={() => void handleCreateClick()}
          />
        }
      />

      <FilterContainer>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end">
          <FilterField label="Status">
            <FilterSelect
              value={statusFilter}
              onChange={(value) =>
                setStatusFilter(
                  (value as
                    | 'confirmed'
                    | 'in_progress'
                    | 'cancelled'
                    | 'all') ?? 'confirmed',
                )
              }
              options={[
                { value: 'confirmed', label: 'Tugatilgan' },
                { value: 'in_progress', label: 'Jarayonda' },
                { value: 'cancelled', label: 'Bekor qilingan' },
                { value: 'all', label: 'Barchasi' },
              ]}
            />
          </FilterField>

          <FilterField label="Qidiruv">
            <FilterInput
              value={query}
              onChange={setQuery}
              placeholder="Hujjat raqami yoki status..."
            />
          </FilterField>

          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={setDateFrom}
            onToChange={setDateTo}
            className="min-w-0"
          />
        </div>
      </FilterContainer>

      <InfoListTable
        columns={columns}
        rows={filtered}
        rowKey={(row) => row.id}
        isLoading={isLoading}
        emptyLabel="Inventarizatsiya hujjatlari topilmadi"
        onRowClick={(row) =>
          navigate(`/main-warehouse/inspection/inventory/${row.id}`)
        }
      />

      <InfoModal
        isOpen={isInProgressModalOpen}
        onClose={() => setIsInProgressModalOpen(false)}
        status="warning"
        title="Jarayondagi reviziya aniqlandi"
        description={`Jarayondagi hujjat: ${
          activeInProgress?.documentNumber ?? '-'
        }`}
        message="Yangi inventarizatsiya ochishdan oldin mavjud reviziyani yakunlang yoki bekor qiling."
        buttonLabel="Tushunarli"
      />
    </section>
  );
}

function InventoryCreateIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6h16M4 12h16M4 18h10" />
      <path d="M18 16v4M16 18h4" />
    </svg>
  );
}
