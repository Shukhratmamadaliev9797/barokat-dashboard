/* eslint-disable smart-city/component-max-lines */
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
  InfoModal,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  normalizeApiBaseUrl,
  parseList,
} from '../../books/create/utils/inventory-add-book.shared';
import { PublisherCreateModal } from '../../books/create/components/publisher-create-modal';
import { PublishersFilters } from './publishers-filters';
import { PublishersTable } from './publishers-table';
import { PublishersDetailsModal } from './publishers-details-modal';
import type { PublisherRow } from '../types/publishers.types';
import { usePublishersPage } from '../hooks/use-publishers-page';

export function PublishersPageView() {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const state = usePublishersPage();
  const [createNameError, setCreateNameError] = useState('');
  const [editNameError, setEditNameError] = useState('');

  if (state.isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (state.loadError) {
    if (state.loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={state.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={state.loadError.message}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  const savePublisher = async () => {
    const trimmedName = state.newPublisherName.trim();
    if (!trimmedName) {
      setCreateNameError('Nashriyot nomini kiriting');
      return;
    }
    setCreateNameError('');
    try {
      const uploadedImageUrl = state.newPublisherImageFile
        ? await state.uploadPublisherImage(trimmedName, state.newPublisherImageFile)
        : '';
      if (state.newPublisherImageFile && uploadedImageUrl === null) return;

      const response = await fetch(`${normalizeApiBaseUrl()}/publishers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: trimmedName,
          imageUrl: uploadedImageUrl || undefined,
          description: state.newPublisherDescription.trim() || undefined,
        }),
      });
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }
      toast.success("Nashriyot qo'shildi");
      state.closeCreateModal();
      await state.load();
    } catch {
      toast.error("Nashriyotni saqlab bo'lmadi");
    }
  };

  const savePublisherEdit = async () => {
    if (!state.editTarget) return;
    const trimmedName = state.editPublisherName.trim();
    if (!trimmedName) {
      setEditNameError('Nashriyot nomini kiriting');
      return;
    }
    setEditNameError('');
    state.setIsSavingEdit(true);
    try {
      let nextImageUrl = state.editPublisherImageUrl || '';
      if (state.editPublisherImageFile) {
        const uploaded = await state.uploadPublisherImage(
          trimmedName,
          state.editPublisherImageFile,
        );
        if (uploaded === null) return;
        nextImageUrl = uploaded;
      }

      const response = await fetch(
        `${normalizeApiBaseUrl()}/publishers/${state.editTarget.id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            name: trimmedName,
            description: state.editPublisherDescription.trim() || undefined,
            imageUrl: nextImageUrl || undefined,
          }),
        },
      );
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }

      toast.success('Nashriyot yangilandi');
      state.closeEditModal();
      if (state.selectedPublisher?.id === state.editTarget.id) {
        state.setSelectedPublisher(null);
      }
      await state.load();
    } catch {
      toast.error("Nashriyotni yangilab bo'lmadi");
    } finally {
      state.setIsSavingEdit(false);
    }
  };

  const checkPublisherDelete = async (publisher: PublisherRow) => {
    try {
      const response = await fetch(`${normalizeApiBaseUrl()}/book-variants`, {
        credentials: 'include',
      });
      if (!response.ok) {
        toast.error("Nashriyot bog'liqligini tekshirib bo'lmadi");
        return;
      }
      const variants = parseList<{ id: number; publisherId?: number | null }>(
        await response.json().catch(() => null),
      );
      const linkedCount = variants.filter(
        (variant) => Number(variant.publisherId) === publisher.id,
      ).length;
      if (linkedCount > 0) {
        state.setDeleteBlocked({
          publisher,
          reason: `Bu nashriyot ${linkedCount} ta bog'langan yozuvga ega. Avval bog'lanishni yeching.`,
        });
        return;
      }
      state.setDeleteTarget(publisher);
    } catch {
      toast.error("Nashriyot bog'liqligini tekshirib bo'lmadi");
    }
  };

  const deletePublisher = async () => {
    if (!state.deleteTarget) return;
    state.setIsDeleting(true);
    try {
      const response = await fetch(
        `${normalizeApiBaseUrl()}/publishers/${state.deleteTarget.id}`,
        {
          method: 'DELETE',
          credentials: 'include',
        },
      );
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }
      if (state.selectedPublisher?.id === state.deleteTarget.id) {
        state.setSelectedPublisher(null);
      }
      toast.success("Nashriyot o'chirildi");
      state.setDeleteTarget(null);
      await state.load();
    } catch {
      toast.error("Nashriyotni o'chirib bo'lmadi");
    } finally {
      state.setIsDeleting(false);
    }
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Nashriyotlar"
        description="Nashriyotlar ro'yxatini boshqaring va tahrirlang."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Nashriyotlar' },
        ]}
        action={
          <IconOutlineButton
            label="Yangi nashriyot"
            size="sm"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M4 18V6.5A2.5 2.5 0 0 1 6.5 4H17a3 3 0 0 1 3 3v11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 10h8M8 14h5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
            onClick={() => state.setIsCreateOpen(true)}
          />
        }
      />

      <PublishersFilters
        query={state.query}
        onQueryChange={state.setQuery}
        onReset={() => {
          state.setQuery('');
        }}
      />

      <PublishersTable
        rows={state.filteredRows}
        isLoading={false}
        onRowOpen={state.setSelectedPublisher}
        onEdit={state.openEditModal}
        onDelete={(publisher) => {
          void checkPublisherDelete(publisher);
        }}
        currentPage={state.currentPage}
        onPageChange={state.setCurrentPage}
      />

      <PublisherCreateModal
        t={t}
        showModal={state.isCreateOpen}
        closeModal={() => {
          setCreateNameError('');
          state.closeCreateModal();
        }}
        newPublisherName={state.newPublisherName}
        setNewPublisherName={(value) => {
          if (createNameError) setCreateNameError('');
          state.setNewPublisherName(value);
        }}
        nameError={createNameError}
        newPublisherDescription={state.newPublisherDescription}
        setNewPublisherDescription={state.setNewPublisherDescription}
        newPublisherImageUrl={state.newPublisherImageUrl}
        setNewPublisherImageUrl={state.setNewPublisherImageUrl}
        setNewPublisherImageFile={state.setNewPublisherImageFile}
        savePublisher={savePublisher}
      />

      <PublisherCreateModal
        t={t}
        showModal={state.editTarget !== null}
        closeModal={() => {
          if (state.isSavingEdit) return;
          setEditNameError('');
          state.closeEditModal();
        }}
        title="Nashriyotni tahrirlash"
        submitLabel={state.isSavingEdit ? 'Saqlanmoqda...' : 'Saqlash'}
        isSaving={state.isSavingEdit}
        newPublisherName={state.editPublisherName}
        setNewPublisherName={(value) => {
          if (editNameError) setEditNameError('');
          state.setEditPublisherName(value);
        }}
        nameError={editNameError}
        newPublisherDescription={state.editPublisherDescription}
        setNewPublisherDescription={state.setEditPublisherDescription}
        newPublisherImageUrl={state.editPublisherImageUrl}
        setNewPublisherImageUrl={state.setEditPublisherImageUrl}
        setNewPublisherImageFile={state.setEditPublisherImageFile}
        savePublisher={() => {
          void savePublisherEdit();
        }}
      />

      <PublishersDetailsModal
        selectedPublisher={state.selectedPublisher}
        linkedItems={state.actualLinkedItems}
        onClose={() => state.setSelectedPublisher(null)}
        onEdit={(publisher) => {
          state.setSelectedPublisher(null);
          state.openEditModal(publisher);
        }}
        onDelete={(publisher) => {
          state.setSelectedPublisher(null);
          void checkPublisherDelete(publisher);
        }}
      />

      <ArchiveConfirmModal
        isOpen={state.deleteTarget !== null}
        isLoading={state.isDeleting}
        title="Nashriyotni o'chirish"
        message={
          state.deleteTarget
            ? `"${state.deleteTarget.name}" nashriyotini o'chirmoqchimisiz?`
            : "Nashriyotni o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => state.setDeleteTarget(null)}
        onConfirm={deletePublisher}
      />

      <InfoModal
        isOpen={state.deleteBlocked !== null}
        onClose={() => state.setDeleteBlocked(null)}
        title="O'chirib bo'lmaydi"
        status="warning"
        message={state.deleteBlocked?.reason}
        buttonLabel="Yopish"
        widthClassName="max-w-md"
      />
    </section>
  );
}
