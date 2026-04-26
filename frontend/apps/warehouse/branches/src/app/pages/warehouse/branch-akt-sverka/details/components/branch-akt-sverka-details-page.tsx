import { BackButton, Button, PageHeader, Typography } from '@frontend-nx2/ui';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GlobalBranchSearchModal } from '../../../../../components/global-branch-search-modal';
import { useBranchAktSverkaDetails } from '../hooks';
import type { BranchFinancialTransaction } from '../types';
import { buildOperationNavigationPath } from '../utils';
import { BranchAktSverkaDetailsFilters } from './branch-akt-sverka-details-filters';
import { BranchAktSverkaDetailsTable } from './branch-akt-sverka-details-table';

export function BranchAktSverkaDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const branchId = Number(id ?? 0);
  const [isBranchSearchOpen, setIsBranchSearchOpen] = useState(false);

  const {
    branches,
    dateFrom,
    dateTo,
    error,
    heading,
    loading,
    searchableRows,
    setDateFrom,
    setDateTo,
    summary,
  } = useBranchAktSverkaDetails(branchId);

  const handleOperationClick = (item: BranchFinancialTransaction) => {
    const path = buildOperationNavigationPath(item, branchId);
    if (path) navigate(path);
  };

  if (loading) {
    return (
      <section>
        <Typography variant="caption" tone="muted">Yuklanmoqda...</Typography>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Fillial akt-sverkasi"
        description="Fillial bo'yicha qarzdorlik va to'lovlar harakati."
        icon={<HeaderIcon />}
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Hisobotlar', onClick: () => navigate('/main-warehouse/reports') },
          { label: 'Fillial akt-sverkasi', onClick: () => navigate('/main-warehouse/reports/branch-akt-sverka') },
          { label: heading },
        ]}
        action={
          <div className="flex items-center gap-2">
            <Button label="Chop etish" size="sm" tone="neutralMono" icon={<PrintIcon />} onClick={() => window.print()} />
            <BackButton onClick={() => navigate('/main-warehouse/reports/branch-akt-sverka')} />
          </div>
        }
      />

      <BranchAktSverkaDetailsFilters
        heading={heading}
        dateFrom={dateFrom}
        dateTo={dateTo}
        setDateFrom={setDateFrom}
        setDateTo={setDateTo}
        onOpenBranchModal={() => setIsBranchSearchOpen(true)}
      />

      {error ? <Typography variant="caption" tone="warning">{error}</Typography> : null}

      <div className="space-y-1 text-center">
        <Typography variant="h4" tone="white">Akt-sverka o&apos;zaro hisob-kitobi</Typography>
        <Typography variant="caption" tone="muted">{heading}</Typography>
      </div>

      <BranchAktSverkaDetailsTable rows={searchableRows} summary={summary} onOperationClick={handleOperationClick} />

      <GlobalBranchSearchModal
        isOpen={isBranchSearchOpen}
        branches={branches}
        selectedId={branchId || null}
        onClose={() => setIsBranchSearchOpen(false)}
        onSelect={(selectedBranchId) => {
          setIsBranchSearchOpen(false);
          if (selectedBranchId !== branchId) {
            navigate(`/main-warehouse/reports/branch-akt-sverka/${selectedBranchId}`);
          }
        }}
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

function PrintIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M7 9V4h10v5M7 14H5a2 2 0 0 1-2-2v-1a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2h-2"
        stroke="#0ea5e9"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 14h10v6H7z"
        stroke="#22c55e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
