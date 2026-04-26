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
import { OnlineDiscountsFilters } from './components/online-discounts-filters';
import { OnlineDiscountsTable } from './components/online-discounts-table';
import { useOnlineDiscountsPage } from './hooks/use-online-discounts-page';
import {
  deleteOnlineDiscount,
  setOnlineDiscountActive,
  type OnlineDiscountRow,
} from './services/online-discounts.api';

export function OnlineDiscountsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const state = useOnlineDiscountsPage();

  const discountsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/discounts'
    : '/online-shop/discounts';
  const createPath = `${discountsPath}/create`;

  const [deleteTarget, setDeleteTarget] = useState<OnlineDiscountRow | null>(null);
  const [toggleTarget, setToggleTarget] = useState<OnlineDiscountRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);

  const hasLoadError = Boolean(state.loadError);
  const isNetworkError = /fetch|network|connection|timeout/i.test(state.loadError);

  const handleDelete = async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteOnlineDiscount(deleteTarget.id);
      toast.success("Chegirma o'chirildi");
      setDeleteTarget(null);
      await state.load();
    } catch {
      toast.error("Chegirmani o'chirib bo`lmadi");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!toggleTarget || isTogglingStatus) return;
    const nextStatus = !toggleTarget.isActiveNow;
    setIsTogglingStatus(true);
    try {
      await setOnlineDiscountActive(toggleTarget.id, nextStatus);
      toast.success(nextStatus ? 'Chegirma faollashtirildi' : 'Chegirma nofaollashtirildi');
      setToggleTarget(null);
      await state.load();
    } catch {
      toast.error("Chegirma holatini yangilab bo'lmadi");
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
        title="Chegirmalar"
        description="Website va ilova uchun mahsulot chegirmalarini boshqaring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(discountsPath) },
          { label: 'Chegirmalar' },
        ]}
        action={
          <IconOutlineButton
            size="sm"
            label="Yangi chegirma yaratish"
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

      <OnlineDiscountsFilters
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

      <OnlineDiscountsTable
        rows={state.filteredRows}
        onDelete={(row) => setDeleteTarget(row)}
        onToggleStatus={(row) => setToggleTarget(row)}
        onRowClick={(row) => navigate(`${discountsPath}/${row.id}`)}
        onView={(row) => navigate(`${discountsPath}/${row.id}`)}
        onEdit={(row) => navigate(`${discountsPath}/${row.id}/edit`)}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null}
        isLoading={isDeleting}
        title="Chegirmani o'chirish"
        status="danger"
        message={
          deleteTarget
            ? `"${deleteTarget.name?.trim() || `Chegirma #${deleteTarget.id}`}" chegirmani o'chirmoqchimisiz?`
            : "Chegirmani o'chirmoqchimisiz?"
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
        title={toggleTarget?.isActiveNow ? 'Chegirmani nofaol qilish' : 'Chegirmani faol qilish'}
        status="warning"
        message={
          (() => {
            if (!toggleTarget) return "Chegirma holatini o'zgartirmoqchimisiz?";
            const label = `"${toggleTarget.name?.trim() || `Chegirma #${toggleTarget.id}`}"`;
            const hasPeriod = Boolean(toggleTarget.startsAt || toggleTarget.endsAt);
            const isExpired = Boolean(
              toggleTarget.endsAt &&
                new Date(toggleTarget.endsAt).getTime() < Date.now(),
            );

            if (toggleTarget.isActiveNow) {
              return hasPeriod
                ? `${label} chegirmani nofaol qilmoqchimisiz? Ogohlantirish: hozir nofaol qilsangiz, tugash vaqti hozirgi vaqtga belgilanadi.`
                : `${label} chegirmani nofaol qilmoqchimisiz?`;
            }

            if (isExpired) {
              return `${label} chegirmani faol qilmoqchimisiz? Ogohlantirish: faol qilsangiz, boshlanish vaqti hozirgi vaqtga belgilanadi. Tugash vaqtini tahrirlashda kiriting.`;
            }

            return `${label} chegirmani faol qilmoqchimisiz?`;
          })()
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
