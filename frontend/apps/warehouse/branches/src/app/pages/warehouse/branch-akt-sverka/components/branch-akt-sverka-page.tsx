import {
  FilterContainer,
  FilterField,
  FilterInput,
  InfoListTable,
  PageHeader,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBranchAktSverkaPage } from '../hooks';
import type { BranchItem } from '../types';
import { formatAddress } from '../utils';

export function BranchAktSverkaPage() {
  const navigate = useNavigate();
  const { error, filteredRows, loading, query, setQuery } = useBranchAktSverkaPage();

  const columns = useMemo<InfoListTableColumn<BranchItem>[]>(() => {
    return [
      {
        key: 'index',
        header: '#',
        width: '72px',
        renderCell: (row: BranchItem) =>
          String(filteredRows.findIndex((item) => item.id === row.id) + 1),
      },
      {
        key: 'name',
        header: 'Fillial',
        renderCell: (row: BranchItem) => row.name || '-',
      },
      {
        key: 'code',
        header: 'Kod',
        width: '120px',
        renderCell: (row: BranchItem) => row.code || '-',
      },
      {
        key: 'phone',
        header: 'Telefon',
        width: '180px',
        renderCell: (row: BranchItem) => row.phoneNumber || '-',
      },
      {
        key: 'address',
        header: 'Manzil',
        renderCell: (row: BranchItem) => formatAddress(row) || '-',
      },
      {
        key: 'status',
        header: 'Holat',
        width: '130px',
        renderCell: (row: BranchItem) =>
          row.status === 'active' ? 'Faol' : 'Nofaol',
      },
    ];
  }, [filteredRows]);

  return (
    <section className="space-y-4">
      <PageHeader
        title="Fillial akt-sverkasi"
        description="Filliallar bo'yicha akt-sverka hisobotini ko'ring."
        icon={<HeaderIcon />}
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Hisobotlar', onClick: () => navigate('/main-warehouse/reports') },
          { label: 'Fillial akt-sverkasi' },
        ]}
      />

      <FilterContainer>
        <FilterField label="Qidiruv">
          <FilterInput value={query} onChange={setQuery} placeholder="Fillial qidirish..." />
        </FilterField>
      </FilterContainer>

      {error ? <Typography variant="caption" tone="warning">{error}</Typography> : null}

      <InfoListTable
        columns={columns}
        rows={filteredRows}
        rowKey={(row: BranchItem) => row.id}
        isLoading={loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Filliallar topilmadi"
        onRowClick={(row: BranchItem) =>
          navigate(`/main-warehouse/reports/branch-akt-sverka/${row.id}`)
        }
      />
    </section>
  );
}

function HeaderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M8 3h8m-8 4h8m-8 4h8m-8 4h5M6 3h.01M6 7h.01M6 11h.01M6 15h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
