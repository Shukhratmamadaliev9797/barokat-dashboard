import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { OnlineCouponsFilters } from './components/online-coupons-filters';
import { OnlineCouponsTable } from './components/online-coupons-table';
import { useOnlineCouponsPage } from './hooks/use-online-coupons-page';
import {
  deleteOnlineCoupon,
  setOnlineCouponActive,
  type OnlineCouponRow,
} from './services/online-coupons.api';

export function OnlineCouponsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const state = useOnlineCouponsPage();

  const couponsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/coupons'
    : '/online-shop/coupons';
  const createPath = `${couponsPath}/create`;

  const [deleteTarget, setDeleteTarget] = useState<OnlineCouponRow | null>(null);
  const [toggleTarget, setToggleTarget] = useState<OnlineCouponRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);

  const hasLoadError = Boolean(state.loadError);
  const isNetworkError = /fetch|network|connection|timeout/i.test(state.loadError);

  const handleDelete = async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteOnlineCoupon(deleteTarget.id);
      toast.success("Promokod o'chirildi");
      setDeleteTarget(null);
      await state.load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Promokodni o'chirib bo`lmadi",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!toggleTarget || isTogglingStatus) return;
    const nextStatus = !toggleTarget.isActiveNow;
    setIsTogglingStatus(true);
    try {
      await setOnlineCouponActive(toggleTarget.id, nextStatus);
      toast.success(
        nextStatus ? 'Promokod faollashtirildi' : 'Promokod nofaollashtirildi',
      );
      setToggleTarget(null);
      await state.load();
    } catch {
      toast.error("Promokod holatini yangilab bo'lmadi");
    } finally {
      setIsTogglingStatus(false);
    }
  };

  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (hasLoadError) {
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={state.retryLoad} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={state.loadError}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Promokodlar"
        description="Onlayn do'kon uchun promokodlarni boshqaring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(couponsPath) },
          { label: 'Promokodlar' },
        ]}
        action={
          <IconOutlineButton
            size="sm"
            label="Yangi promokod qo'shish"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
            onClick={() => navigate(createPath)}
          />
        }
      />

      <OnlineCouponsFilters
        search={state.search}
        typeFilter={state.typeFilter}
        statusFilter={state.statusFilter}
        onSearchChange={state.setSearch}
        onTypeFilterChange={state.setTypeFilter}
        onStatusFilterChange={state.setStatusFilter}
        onReset={() => {
          state.setSearch('');
          state.setTypeFilter('');
          state.setStatusFilter('all');
        }}
      />

      <OnlineCouponsTable
        rows={state.filteredRows}
        onDelete={(row) => setDeleteTarget(row)}
        onToggleStatus={(row) => setToggleTarget(row)}
        onRowClick={(row) => navigate(`${couponsPath}/${row.id}`)}
        onView={(row) => navigate(`${couponsPath}/${row.id}`)}
        onEdit={(row) => navigate(`${couponsPath}/${row.id}/edit`)}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null}
        isLoading={isDeleting}
        title="Promokodni o'chirish"
        status="danger"
        message={
          deleteTarget
            ? `"${deleteTarget.name?.trim() || deleteTarget.code || `Promokod #${deleteTarget.id}`}" promokodni o'chirmoqchimisiz?`
            : "Promokodni o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          void handleDelete();
        }}
      />

      <ArchiveConfirmModal
        isOpen={toggleTarget !== null}
        isLoading={isTogglingStatus}
        title={
          toggleTarget && toggleTarget.isActiveNow
            ? 'Promokodni nofaol qilish'
            : 'Promokodni faol qilish'
        }
        status="warning"
        message={
          toggleTarget
            ? toggleTarget.isActiveNow
              ? `"${toggleTarget.name?.trim() || toggleTarget.code || `Promokod #${toggleTarget.id}`}" promokodni nofaol qilmoqchimisiz?`
              : `"${toggleTarget.name?.trim() || toggleTarget.code || `Promokod #${toggleTarget.id}`}" promokodni faol qilmoqchimisiz?`
            : "Promokod holatini o'zgartirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="Tasdiqlash"
        loadingLabel="Saqlanmoqda..."
        onClose={() => setToggleTarget(null)}
        onConfirm={() => {
          void handleToggleStatus();
        }}
      />
    </section>
  );
}
