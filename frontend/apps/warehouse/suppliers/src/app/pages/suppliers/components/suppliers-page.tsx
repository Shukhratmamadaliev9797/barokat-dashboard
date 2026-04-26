import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArchiveConfirmModal,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  InfoModal,
  PageHeader,
  Typography,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { useSuppliersPageController } from '../hooks';
import { SuppliersTable } from './suppliers-table';

export function SuppliersPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const addLabel = t('app.suppliers.add').replace(/^\s*\+\s*/, '').trim();
  const suppliersPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const {
    query,
    setQuery,
    rows,
    loading,
    loadError,
    retryLoad,
    headers,
    deleteTarget,
    deleteCheck,
    isDeleteCheckLoading,
    showDeleteBlockedModal,
    isDeleting,
    requestHardDelete,
    confirmHardDelete,
    closeDeleteModals,
  } = useSuppliersPageController();

  if (loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={retryLoad} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={loadError}
        onRetry={retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title={t('app.suppliers.title')}
        description="Ta'minotchilar ro'yxatini ko'ring va ular bilan bog'liq amallarni bajaring."
        breadcrumbItems={[
          { label: "Ta'minotchilar", onClick: () => navigate(suppliersPath) },
          { label: t('app.suppliers.title') },
        ]}
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M3 21h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 21V7l7-4 7 4v14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 9h6M9 13h6M10 21v-4h4v4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={
          <IconOutlineButton
            label={addLabel}
            size="sm"
            icon={
              <svg
                viewBox="0 0 24 24"
                width={16}
                height={16}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="3" />
                <path d="M19 8v6" />
                <path d="M16 11h6" />
              </svg>
            }
            iconColor="var(--color-green)"
            onClick={() => navigate(`${suppliersPath}/new`)}
          />
        }
      />

      <FilterContainer>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '12px',
          }}
        >
          <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
            <FilterField label={t('app.suppliers.search')}>
              <FilterInput
                value={query}
                onChange={setQuery}
                placeholder={t('app.suppliers.searchPlaceholder')}
              />
            </FilterField>
          </div>
          <div
            style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}
          >
            <FilterResetButton
              onClick={() => setQuery('')}
              ariaLabel="reset-suppliers-filters"
              title="Filterni tozalash"
            />
          </div>
        </div>
      </FilterContainer>

      <SuppliersTable
        rows={rows}
        loading={false}
        headers={headers}
        loadingLabel={t('common.loading')}
        emptyLabel={t('app.suppliers.empty')}
        onOpen={(id) => navigate(`/suppliers/${id}`)}
        onEdit={(id) => navigate(`/suppliers/${id}/edit`)}
        onOpenAktSverka={(id) => navigate(`${suppliersPath}/akt-sverka/${id}`)}
        onDelete={(id) => {
          void requestHardDelete(id);
        }}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null && !showDeleteBlockedModal}
        isLoading={isDeleting}
        confirmDisabled={
          isDeleteCheckLoading || !deleteCheck || !deleteCheck.canDelete
        }
        title="Ta'minotchini o'chirish"
        message={
          deleteTarget
            ? `"${deleteTarget.name || `ID ${deleteTarget.id}`}" ta'minotchisini o'chirmoqchimisiz?`
            : "Ta'minotchini o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={closeDeleteModals}
        onConfirm={confirmHardDelete}
      >
        {isDeleteCheckLoading ? (
          <Typography as="p" variant="caption" tone="muted">
            O'chirishdan oldin holat tekshirilmoqda...
          </Typography>
        ) : null}
        <div
          className="rounded-lg border p-2"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <Typography as="p" variant="caption" tone="muted">
            Bu amal qaytarilmaydi va ta&apos;minotchi to&apos;liq hard delete qilinadi.
          </Typography>
        </div>
      </ArchiveConfirmModal>

      <InfoModal
        isOpen={deleteTarget !== null && showDeleteBlockedModal}
        onClose={closeDeleteModals}
        title="O'chirib bo'lmaydi"
        status="danger"
        widthClassName="max-w-md"
        message={
          deleteTarget
            ? `"${deleteTarget.name || `ID ${deleteTarget.id}`}" ta'minotchida bog'langan ma'lumotlar bor.`
            : "Ta'minotchida bog'langan ma'lumotlar bor."
        }
        buttonLabel="Tushunarli"
        onButtonClick={closeDeleteModals}
      >
        <div className="space-y-1">
          {(deleteCheck?.reasons ?? []).map((reason, index) => (
            <Typography
              key={`${reason}-${index}`}
              as="p"
              variant="caption"
              tone="muted"
            >
              - {reason}
            </Typography>
          ))}
        </div>
      </InfoModal>
    </section>
  );
}
