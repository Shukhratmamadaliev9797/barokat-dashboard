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
import { AuthorCreateModal } from '../../books/create/components/author-create-modal';
import { AuthorsFilters } from './authors-filters';
import { AuthorsTable } from './authors-table';
import { AuthorsDetailsModal } from './authors-details-modal';
import type { AuthorRow, AuthorTopFilter } from '../types/authors.types';
import { useAuthorsPage } from '../hooks/use-authors-page';

export function AuthorsPageView() {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const state = useAuthorsPage();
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

  const saveAuthor = async () => {
    const trimmedName = state.newAuthorName.trim();
    if (!trimmedName) {
      setCreateNameError('Muallif nomini kiriting');
      return;
    }
    setCreateNameError('');
    try {
      const uploadedImageUrl = state.newAuthorImageFile
        ? await state.uploadAuthorImage(trimmedName, state.newAuthorImageFile)
        : '';
      if (state.newAuthorImageFile && uploadedImageUrl === null) return;

      const response = await fetch(`${normalizeApiBaseUrl()}/authors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: trimmedName,
          imageUrl: uploadedImageUrl || undefined,
          description: state.newAuthorDescription.trim() || undefined,
        }),
      });
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }
      toast.success("Muallif qo'shildi");
      state.closeCreateModal();
      await state.load();
    } catch {
      toast.error("Muallifni saqlab bo'lmadi");
    }
  };

  const saveAuthorEdit = async () => {
    if (!state.editTarget) return;
    const trimmedName = state.editAuthorName.trim();
    if (!trimmedName) {
      setEditNameError('Muallif nomini kiriting');
      return;
    }
    setEditNameError('');
    state.setIsSavingEdit(true);
    try {
      let nextImageUrl = state.editAuthorImageUrl || '';
      if (state.editAuthorImageFile) {
        const uploaded = await state.uploadAuthorImage(
          trimmedName,
          state.editAuthorImageFile,
        );
        if (uploaded === null) return;
        nextImageUrl = uploaded;
      }

      const response = await fetch(
        `${normalizeApiBaseUrl()}/authors/${state.editTarget.id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            name: trimmedName,
            description: state.editAuthorDescription.trim(),
            isTop: state.editAuthorIsTop,
            imageUrl: nextImageUrl,
          }),
        },
      );
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }

      toast.success('Muallif yangilandi');
      state.closeEditModal();
      if (state.selectedAuthor?.id === state.editTarget.id) {
        state.setSelectedAuthor(null);
      }
      await state.load();
    } catch {
      toast.error("Muallifni yangilab bo'lmadi");
    } finally {
      state.setIsSavingEdit(false);
    }
  };

  const checkAuthorDelete = async (author: AuthorRow) => {
    try {
      const normalizedAuthorName = author.name.trim().toLowerCase();
      const linkedBookCount = state.books.filter(
        (row) =>
          String(row.author ?? '').trim().toLowerCase() === normalizedAuthorName,
      ).length;
      const response = await fetch(`${normalizeApiBaseUrl()}/book-variants`, {
        credentials: 'include',
      });
      if (!response.ok) {
        toast.error("Muallif bog'liqligini tekshirib bo'lmadi");
        return;
      }
      const variants = parseList<{ id: number; authorId?: number | null }>(
        await response.json().catch(() => null),
      );
      const linkedCount = variants.filter(
        (variant) => Number(variant.authorId) === author.id,
      ).length;
      const totalLinked = linkedBookCount + linkedCount;
      if (totalLinked > 0) {
        state.setDeleteBlocked({
          author,
          reason: `Bu muallif ${totalLinked} ta bog'langan yozuvga ega. Avval bog'lanishni yeching.`,
        });
        return;
      }
      state.setDeleteTarget(author);
    } catch {
      toast.error("Muallif bog'liqligini tekshirib bo'lmadi");
    }
  };

  const deleteAuthor = async () => {
    if (!state.deleteTarget) return;
    state.setIsDeleting(true);
    try {
      const response = await fetch(
        `${normalizeApiBaseUrl()}/authors/${state.deleteTarget.id}`,
        {
          method: 'DELETE',
          credentials: 'include',
        },
      );
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }
      if (state.selectedAuthor?.id === state.deleteTarget.id) {
        state.setSelectedAuthor(null);
      }
      toast.success("Muallif o'chirildi");
      state.setDeleteTarget(null);
      await state.load();
    } catch {
      toast.error("Muallifni o'chirib bo'lmadi");
    } finally {
      state.setIsDeleting(false);
    }
  };

  const toggleAuthorTop = async (row: AuthorRow, nextValue: boolean) => {
    if (state.topUpdatingIds.has(row.id)) return;
    state.setTopUpdatingIds((prev) => new Set(prev).add(row.id));
    try {
      const response = await fetch(`${normalizeApiBaseUrl()}/authors/${row.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isTop: nextValue }),
      });
      if (!response.ok) {
        toast.error(await state.readErrorMessage(response));
        return;
      }
      toast.success(
        nextValue
          ? 'Muallif top sifatida belgilandi'
          : 'Muallif top holatidan olindi',
      );
      await state.load();
    } catch {
      toast.error("Top holatini saqlab bo'lmadi");
    } finally {
      state.setTopUpdatingIds((prev) => {
        const next = new Set(prev);
        next.delete(row.id);
        return next;
      });
    }
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Mualliflar"
        description="Mualliflar ro'yxatini boshqaring va tahrirlang."
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Mualliflar' },
        ]}
        action={
          <IconOutlineButton
            label="Yangi muallif"
            size="sm"
            iconColor="var(--color-cyan-accent)"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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

      <AuthorsFilters
        query={state.query}
        topFilter={state.topFilter}
        onQueryChange={state.setQuery}
        onTopFilterChange={(value) => state.setTopFilter(value as AuthorTopFilter)}
        onReset={() => {
          state.setQuery('');
          state.setTopFilter('all');
        }}
      />

      <AuthorsTable
        rows={state.filteredRows}
        isLoading={false}
        onRowOpen={state.setSelectedAuthor}
        onEdit={state.openEditModal}
        onDelete={(author) => {
          void checkAuthorDelete(author);
        }}
        isTopUpdatingIds={state.topUpdatingIds}
        onToggleTop={toggleAuthorTop}
        currentPage={state.currentPage}
        onPageChange={state.setCurrentPage}
      />

      <AuthorCreateModal
        t={t}
        showModal={state.isCreateOpen}
        closeModal={() => {
          setCreateNameError('');
          state.closeCreateModal();
        }}
        newAuthorName={state.newAuthorName}
        setNewAuthorName={(value) => {
          if (createNameError) setCreateNameError('');
          state.setNewAuthorName(value);
        }}
        nameError={createNameError}
        showDescriptionField
        newAuthorDescription={state.newAuthorDescription}
        setNewAuthorDescription={state.setNewAuthorDescription}
        newAuthorImageUrl={state.newAuthorImageUrl}
        setNewAuthorImageUrl={state.setNewAuthorImageUrl}
        setNewAuthorImageFile={state.setNewAuthorImageFile}
        saveAuthor={saveAuthor}
      />

      <AuthorCreateModal
        t={t}
        showModal={state.editTarget !== null}
        closeModal={() => {
          if (state.isSavingEdit) return;
          setEditNameError('');
          state.closeEditModal();
        }}
        title="Muallifni tahrirlash"
        submitLabel={state.isSavingEdit ? 'Saqlanmoqda...' : 'Saqlash'}
        isSaving={state.isSavingEdit}
        newAuthorName={state.editAuthorName}
        setNewAuthorName={(value) => {
          if (editNameError) setEditNameError('');
          state.setEditAuthorName(value);
        }}
        nameError={editNameError}
        showDescriptionField
        newAuthorDescription={state.editAuthorDescription}
        setNewAuthorDescription={state.setEditAuthorDescription}
        showTopField
        isTop={state.editAuthorIsTop}
        setIsTop={state.setEditAuthorIsTop}
        newAuthorImageUrl={state.editAuthorImageUrl}
        setNewAuthorImageUrl={state.setEditAuthorImageUrl}
        setNewAuthorImageFile={state.setEditAuthorImageFile}
        saveAuthor={() => {
          void saveAuthorEdit();
        }}
      />

      <AuthorsDetailsModal
        selectedAuthor={state.selectedAuthor}
        linkedBooks={state.actualLinkedBooks}
        onClose={() => state.setSelectedAuthor(null)}
        onEdit={(author) => {
          state.setSelectedAuthor(null);
          state.openEditModal(author);
        }}
        onDelete={(author) => {
          state.setSelectedAuthor(null);
          void checkAuthorDelete(author);
        }}
      />

      <ArchiveConfirmModal
        isOpen={state.deleteTarget !== null}
        isLoading={state.isDeleting}
        title="Muallifni o'chirish"
        message={
          state.deleteTarget
            ? `"${state.deleteTarget.name}" muallifini o'chirmoqchimisiz?`
            : "Muallifni o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => state.setDeleteTarget(null)}
        onConfirm={deleteAuthor}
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
