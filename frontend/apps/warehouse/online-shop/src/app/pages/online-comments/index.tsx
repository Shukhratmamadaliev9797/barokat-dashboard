import { useState } from 'react';
import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useLocation, useNavigate } from 'react-router-dom';
import { OnlineCommentsFilters } from './components/online-comments-filters';
import { OnlineCommentsDetailModal } from './components/online-comments-detail-modal';
import { OnlineCommentsStatusTabs } from './components/online-comments-status-tabs';
import { OnlineCommentsTable } from './components/online-comments-table';
import type { OnlineCommentRow, ReviewStatus } from './online-comments.types';
import { useOnlineCommentsToastActions } from './hooks/use-online-comments-toast-actions';
import { useOnlineCommentsPage } from './hooks/use-online-comments-page';

export function OnlineCommentsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const commentsPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/comments'
    : '/online-shop/comments';
  const toast = useToast();
  const state = useOnlineCommentsPage();
  const [selectedRow, setSelectedRow] = useState<OnlineCommentRow | null>(null);
  const actions = useOnlineCommentsToastActions({
    toast,
    updateStatus: state.updateStatus,
    archiveComment: state.archiveComment,
  });

  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (state.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(state.loadError);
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

  const handleModalStatusUpdate = async (nextStatus: ReviewStatus) => {
    if (!selectedRow) return;
    const success = await actions.updateStatusInModal(selectedRow, nextStatus);

    if (success) {
      setSelectedRow(null);
    }
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Sharhlar"
        description="Foydalanuvchi sharhlarini moderatsiya qiling va rad etilganlarini arxivga yuboring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(commentsPath) },
          { label: 'Sharhlar' },
        ]}
        icon={
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
          </svg>
        }
      />

      <OnlineCommentsFilters
        nameFilter={state.nameFilter}
        ratingFilter={state.ratingFilter}
        setNameFilter={state.setNameFilter}
        setRatingFilter={state.setRatingFilter}
      />

      <OnlineCommentsStatusTabs
        activeTab={state.activeTab}
        onChange={(next) => {
          setSelectedRow(null);
          state.setActiveTab(next);
        }}
      />

      <OnlineCommentsTable
        rows={state.filteredRows}
        onRowClick={setSelectedRow}
        onApprove={(row) => {
          void actions.approveComment(row);
        }}
        onReject={(row) => {
          void actions.rejectComment(row);
        }}
        onArchive={(row) => {
          void actions.archiveCommentWithToast(row);
        }}
      />

      <OnlineCommentsDetailModal
        row={selectedRow}
        actionLoading={state.actionLoadingId === selectedRow?.id}
        onClose={() => setSelectedRow(null)}
        onUpdateStatus={handleModalStatusUpdate}
        onArchive={async () => {
          if (!selectedRow) return;
          const success = await actions.archiveCommentWithToast(selectedRow);
          if (success) {
            setSelectedRow(null);
          }
        }}
      />
    </section>
  );
}
