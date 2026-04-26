import { useMemo, useState } from 'react';
import {
  deleteUser,
  fetchUserHardDeleteCheck,
  updateUser,
  type SystemUser,
  type UserHardDeleteCheckResponse,
} from '../../services/system-access.api';
import type { SystemUsersActionMessages } from '../types';

type UseSystemUsersActionsOptions = {
  messages: SystemUsersActionMessages;
  notifySuccess: (message: string) => void;
  notifyError: (message: string) => void;
  onDeleteSuccess: (id: number) => void;
  onTerminateSuccess: (id: number) => void;
};

type UseSystemUsersActionsResult = {
  deleteCheck: UserHardDeleteCheckResponse | null;
  isTerminating: boolean;
  isDeleting: boolean;
  isDeleteCheckLoading: boolean;
  isTerminateModalOpen: boolean;
  isDeleteConfirmOpen: boolean;
  isDeleteBlockedOpen: boolean;
  isDeleteConfirmDisabled: boolean;
  openTerminateModal: (row: SystemUser) => void;
  closeTerminateModal: () => void;
  confirmTerminate: () => void;
  openDeleteModal: (row: SystemUser) => void;
  closeDeleteFlow: () => void;
  confirmDelete: () => void;
};

export function useSystemUsersActions({
  messages,
  notifySuccess,
  notifyError,
  onDeleteSuccess,
  onTerminateSuccess,
}: UseSystemUsersActionsOptions): UseSystemUsersActionsResult {
  const [terminateRow, setTerminateRow] = useState<SystemUser | null>(null);
  const [isTerminating, setIsTerminating] = useState(false);
  const [deleteRow, setDeleteRow] = useState<SystemUser | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteCheck, setDeleteCheck] = useState<UserHardDeleteCheckResponse | null>(
    null,
  );
  const [isDeleteCheckLoading, setIsDeleteCheckLoading] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);

  const resetDeleteFlow = () => {
    setDeleteRow(null);
    setDeleteCheck(null);
    setIsDeleteCheckLoading(false);
    setShowDeleteBlockedModal(false);
    setIsDeleting(false);
  };

  const openTerminateModal = (row: SystemUser) => {
    setTerminateRow(row);
  };

  const closeTerminateModal = () => {
    if (isTerminating) return;
    setTerminateRow(null);
  };

  const confirmTerminate = () => {
    if (!terminateRow) return;
    setIsTerminating(true);

    void updateUser(terminateRow.id, { employmentStatus: 'terminated' })
      .then((ok) => {
        if (!ok) {
          notifyError(messages.terminateError);
          return;
        }
        onTerminateSuccess(terminateRow.id);
        notifySuccess(messages.terminateSuccess);
        setTerminateRow(null);
      })
      .finally(() => {
        setIsTerminating(false);
      });
  };

  const openDeleteModal = (row: SystemUser) => {
    setDeleteRow(row);
    setDeleteCheck(null);
    setShowDeleteBlockedModal(false);
    setIsDeleteCheckLoading(true);

    void fetchUserHardDeleteCheck(row.id)
      .then((payload) => {
        setDeleteCheck(payload);
        setShowDeleteBlockedModal(!payload.canDelete);
      })
      .catch((loadError) => {
        resetDeleteFlow();
        notifyError(
          loadError instanceof Error ? loadError.message : messages.deleteCheckError,
        );
      })
      .finally(() => {
        setIsDeleteCheckLoading(false);
      });
  };

  const closeDeleteFlow = () => {
    if (isDeleting) return;
    resetDeleteFlow();
  };

  const confirmDelete = () => {
    if (!deleteRow) return;
    setIsDeleting(true);

    void deleteUser(deleteRow.id)
      .then((ok) => {
        if (!ok) {
          notifyError(messages.genericError);
          return;
        }
        onDeleteSuccess(deleteRow.id);
        notifySuccess(messages.deleteSuccess);
        resetDeleteFlow();
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  const isTerminateModalOpen = terminateRow !== null;
  const isDeleteConfirmOpen =
    deleteRow !== null && !showDeleteBlockedModal && !isDeleteCheckLoading;
  const isDeleteBlockedOpen = deleteRow !== null && showDeleteBlockedModal;

  const isDeleteConfirmDisabled = useMemo(
    () => isDeleteCheckLoading || !deleteCheck || !deleteCheck.canDelete,
    [deleteCheck, isDeleteCheckLoading],
  );

  return {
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
  };
}
