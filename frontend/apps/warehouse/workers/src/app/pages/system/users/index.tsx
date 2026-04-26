import { useNavigate } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import { useToast } from '@frontend-nx2/ui';
import {
  SystemUsersActionModals,
  SystemUsersFilters,
  SystemUsersPageHeader,
  SystemUsersTable,
} from './components';
import { useSystemUsersActions, useSystemUsersData } from './hooks';

export function SystemUsersPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const toast = useToast();
  const deleteCheckLoadingText = `${t('common.loading')}...`;
  const {
    roles,
    loading,
    error,
    query,
    roleId,
    filteredRows,
    setQuery,
    setRoleId,
    clearFilters,
    removeRowById,
  } = useSystemUsersData({
    loadErrorText: t('common.error'),
  });

  const {
    deleteCheck,
    isTerminating,
    isDeleting,
    isDeleteCheckLoading,
    isTerminateModalOpen,
    isDeleteConfirmOpen,
    isDeleteBlockedOpen,
    isDeleteConfirmDisabled,
    openTerminateModal,
    closeTerminateModal,
    confirmTerminate,
    openDeleteModal,
    closeDeleteFlow,
    confirmDelete,
  } = useSystemUsersActions({
    messages: {
      genericError: t('common.error'),
      terminateError: "Hodimni ishdan bo'shatib bo'lmadi",
      terminateSuccess: "Hodim ishdan bo'shatildi",
      deleteSuccess: "Hodim o'chirildi",
      deleteCheckError: "O'chirish tekshiruvini olib bo'lmadi",
    },
    notifySuccess: (message) => toast.success(message),
    notifyError: (message) => toast.error(message),
    onDeleteSuccess: (id) => removeRowById(id),
    onTerminateSuccess: (id) => removeRowById(id),
  });

  return (
    <section className="space-y-4">
      <SystemUsersPageHeader
        onOpenWorkers={() => navigate('/workers')}
        onCreate={() => navigate('/workers/users/create')}
      />

      <SystemUsersFilters
        query={query}
        roleId={roleId}
        roles={roles}
        onQueryChange={setQuery}
        onRoleChange={setRoleId}
        onReset={clearFilters}
      />

      <SystemUsersTable
        rows={error ? [] : filteredRows}
        isLoading={loading}
        emptyLabel={error || t('app.systemUsers.empty')}
        onOpenUser={(id) => navigate(`/workers/users/${id}`)}
        onEditUser={(id) => navigate(`/workers/users/${id}/edit`)}
        onRequestTerminate={openTerminateModal}
        onRequestDelete={openDeleteModal}
      />

      <SystemUsersActionModals
        isTerminateModalOpen={isTerminateModalOpen}
        isTerminating={isTerminating}
        onCloseTerminate={closeTerminateModal}
        onConfirmTerminate={confirmTerminate}
        isDeleteConfirmOpen={isDeleteConfirmOpen}
        isDeleting={isDeleting}
        isDeleteConfirmDisabled={isDeleteConfirmDisabled}
        isDeleteCheckLoading={isDeleteCheckLoading}
        deleteCheckLoadingText={deleteCheckLoadingText}
        onCloseDelete={closeDeleteFlow}
        onConfirmDelete={confirmDelete}
        isDeleteBlockedOpen={isDeleteBlockedOpen}
        deleteCheck={deleteCheck}
        onCloseDeleteBlocked={closeDeleteFlow}
      />
    </section>
  );
}
