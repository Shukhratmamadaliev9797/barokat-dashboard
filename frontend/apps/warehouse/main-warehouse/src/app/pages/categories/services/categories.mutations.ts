import {
  checkCategoryHardDelete,
  createCategory,
  deleteCategoryById,
  hardDeleteCategory,
  patchCategory,
  readErrorMessage,
} from './categories.api';
import type { CategoryEditForm, CategoryForm, CategoryRow } from '../types/categories.types';

export async function saveCategoryCreate(
  form: CategoryForm,
  rows: CategoryRow[],
): Promise<{ ok: true; createdMain: boolean; subCount: number } | { ok: false; message: string }> {
  const mainName = form.mainName.trim();
  const subNames = form.subNames.map((name) => name.trim()).filter(Boolean);
  if (!mainName) return { ok: false, message: "Asosiy bo'lim kiriting" };

  let isMainCreatedNow = false;
  let parentId = rows.find(
    (row) =>
      !row.parentId &&
      row.itemType === form.itemType &&
      row.name.trim().toLowerCase() === mainName.toLowerCase(),
  )?.id;

  if (!parentId) {
    const mainResponse = await createCategory({ name: mainName, itemType: form.itemType });
    if (!mainResponse.ok) {
      return { ok: false, message: await readErrorMessage(mainResponse) };
    }
    const created = (await mainResponse.json().catch(() => null)) as { id?: number } | null;
    parentId = Number(created?.id ?? 0) || undefined;
    isMainCreatedNow = true;
  }

  if (parentId) {
    for (const subName of subNames) {
      const subResponse = await createCategory({ name: subName, itemType: form.itemType, parentId });
      if (!subResponse.ok) {
        return { ok: false, message: await readErrorMessage(subResponse) };
      }
    }
  }

  return { ok: true, createdMain: isMainCreatedNow, subCount: subNames.length };
}

export async function saveCategoryEdit(
  editTarget: CategoryRow,
  editForm: CategoryEditForm,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const mainName = editForm.mainName.trim();
  if (!mainName) return { ok: false, message: "Asosiy bo'lim kiriting" };

  const rootUpdateResponse = await patchCategory(editTarget.id, {
    name: mainName,
    itemType: editForm.itemType,
  });
  if (!rootUpdateResponse.ok) {
    return { ok: false, message: await readErrorMessage(rootUpdateResponse) };
  }

  const originalChildren = editTarget.children ?? [];
  const originalChildIds = new Set(originalChildren.map((child) => child.id));
  const keptExistingChildIds = new Set<number>();

  for (const subItem of editForm.subItems) {
    const subName = subItem.name.trim();
    if (!subName) continue;
    if (subItem.id) {
      const childUpdateResponse = await patchCategory(subItem.id, {
        name: subName,
        itemType: editForm.itemType,
        parentId: editTarget.id,
      });
      if (!childUpdateResponse.ok) {
        return { ok: false, message: await readErrorMessage(childUpdateResponse) };
      }
      keptExistingChildIds.add(subItem.id);
      continue;
    }
    const childCreateResponse = await createCategory({
      name: subName,
      itemType: editForm.itemType,
      parentId: editTarget.id,
    });
    if (!childCreateResponse.ok) {
      return { ok: false, message: await readErrorMessage(childCreateResponse) };
    }
  }

  for (const originalChildId of originalChildIds) {
    if (keptExistingChildIds.has(originalChildId)) continue;
    const childDeleteResponse = await deleteCategoryById(originalChildId);
    if (!childDeleteResponse.ok) {
      return { ok: false, message: await readErrorMessage(childDeleteResponse) };
    }
  }

  return { ok: true };
}

export async function checkDeleteCategory(row: CategoryRow) {
  const response = await checkCategoryHardDelete(row.id);
  if (!response.ok) return { ok: false, message: await readErrorMessage(response) };
  const payload = (await response.json().catch(() => null)) as {
    canDelete?: boolean;
    reasons?: string[];
  } | null;
  const canDelete = Boolean(payload?.canDelete);
  const reason = Array.isArray(payload?.reasons) ? payload.reasons[0] : undefined;
  if (!canDelete) return { ok: false, blockedReason: reason || "Bu bo'limni o'chirib bo'lmaydi" };
  return { ok: true };
}

export async function deleteCategoryHard(id: number) {
  const response = await hardDeleteCategory(id);
  if (!response.ok) return { ok: false, message: await readErrorMessage(response) };
  return { ok: true };
}

export async function toggleCategoryHomeVisibility(
  row: CategoryRow,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const response = await patchCategory(row.id, {
    isHomeVisible: !row.isHomeVisible,
  });
  if (!response.ok) {
    return { ok: false, message: await readErrorMessage(response) };
  }
  return { ok: true };
}
