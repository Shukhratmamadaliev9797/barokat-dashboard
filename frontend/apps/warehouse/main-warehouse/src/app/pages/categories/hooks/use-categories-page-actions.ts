import { useState } from 'react';
import { checkDeleteCategory, deleteCategoryHard, saveCategoryCreate, saveCategoryEdit, toggleCategoryHomeVisibility } from '../services/categories.mutations';
import type { CategoryEditForm, CategoryForm, CategoryRow } from '../types/categories.types';

type Params = {
  toast: { error: (message: string) => void; success: (message: string) => void };
  rows: CategoryRow[];
  selectedCategory: CategoryRow | null;
  setSelectedCategory: (row: CategoryRow | null) => void;
  reload: () => Promise<void>;
};

export function useCategoriesPageActions({
  toast,
  rows,
  selectedCategory,
  setSelectedCategory,
  reload,
}: Params) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createMainNameError, setCreateMainNameError] = useState('');
  const [form, setForm] = useState<CategoryForm>({
    mainName: '',
    subNames: [''],
    itemType: 'book',
  });

  const [editTarget, setEditTarget] = useState<CategoryRow | null>(null);
  const [editMainNameError, setEditMainNameError] = useState('');
  const [editForm, setEditForm] = useState<CategoryEditForm>({
    mainName: '',
    itemType: 'book',
    subItems: [{ name: '' }],
  });
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<CategoryRow | null>(null);
  const [deleteBlockedReason, setDeleteBlockedReason] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [togglingHomeVisibleIds, setTogglingHomeVisibleIds] = useState<number[]>([]);

  const openEditModal = (row: CategoryRow) => {
    const rootRow = row.parentId ? rows.find((item) => item.id === row.parentId) ?? row : row;
    const initialSubItems = (rootRow.children ?? []).map((child) => ({ id: child.id, name: child.name ?? '' }));
    setEditTarget(rootRow);
    setEditForm({
      mainName: rootRow.name ?? '',
      itemType: (rootRow.itemType as 'book' | 'product') ?? 'book',
      subItems: initialSubItems.length > 0 ? initialSubItems : [{ name: '' }],
    });
    setEditMainNameError('');
  };

  const closeEditModal = () => {
    setEditTarget(null);
    setEditMainNameError('');
    setEditForm({ mainName: '', itemType: 'book', subItems: [{ name: '' }] });
  };

  const saveCreate = async () => {
    const mainName = form.mainName.trim();
    if (!mainName) {
      setCreateMainNameError("Asosiy bo'lim kiriting");
      return;
    }
    setCreateMainNameError('');
    const result = await saveCategoryCreate(form, rows);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    if (result.subCount > 0) {
      toast.success(
        result.createdMain
          ? `Bo'lim va ${result.subCount} ta sub bo'lim qo'shildi`
          : `${result.subCount} ta sub bo'lim qo'shildi`,
      );
    } else {
      toast.success(result.createdMain ? "Bo'lim qo'shildi" : "Bo'lim allaqachon mavjud");
    }
    setIsCreateOpen(false);
    setForm({ mainName: '', subNames: [''], itemType: 'book' });
    await reload();
  };

  const saveEdit = async () => {
    if (!editTarget) return;
    const mainName = editForm.mainName.trim();
    if (!mainName) {
      setEditMainNameError("Asosiy bo'lim kiriting");
      return;
    }
    setEditMainNameError('');
    setIsSavingEdit(true);
    const result = await saveCategoryEdit(editTarget, editForm);
    setIsSavingEdit(false);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success("Bo'lim yangilandi");
    closeEditModal();
    if (selectedCategory?.id === editTarget.id) setSelectedCategory(null);
    await reload();
  };

  const checkDelete = async (row: CategoryRow) => {
    const result = await checkDeleteCategory(row);
    if (!result.ok && result.message) {
      toast.error(result.message);
      return;
    }
    if (!result.ok && result.blockedReason) {
      setDeleteBlockedReason(result.blockedReason);
      return;
    }
    setDeleteTarget(row);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const result = await deleteCategoryHard(deleteTarget.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success("Bo'lim o'chirildi");
    if (selectedCategory?.id === deleteTarget.id) setSelectedCategory(null);
    setDeleteTarget(null);
    await reload();
  };

  const toggleHomeVisible = async (row: CategoryRow) => {
    setTogglingHomeVisibleIds((prev) => (prev.includes(row.id) ? prev : [...prev, row.id]));
    const result = await toggleCategoryHomeVisibility(row);
    setTogglingHomeVisibleIds((prev) => prev.filter((id) => id !== row.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(
      row.isHomeVisible
        ? "Bo'lim home sahifadan olib tashlandi"
        : "Bo'lim home sahifaga qo'shildi",
    );
    await reload();
  };

  return {
    isCreateOpen,
    setIsCreateOpen,
    createMainNameError,
    setCreateMainNameError,
    form,
    setForm,
    editTarget,
    setEditTarget,
    editMainNameError,
    setEditMainNameError,
    editForm,
    setEditForm,
    isSavingEdit,
    deleteTarget,
    setDeleteTarget,
    deleteBlockedReason,
    setDeleteBlockedReason,
    isDeleting,
    togglingHomeVisibleIds,
    openEditModal,
    closeEditModal,
    saveCreate,
    saveEdit,
    checkDelete,
    confirmDelete,
    toggleHomeVisible,
  };
}
