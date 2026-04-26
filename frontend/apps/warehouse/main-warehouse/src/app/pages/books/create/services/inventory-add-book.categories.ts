import type { CategoryOption, CreatedResource } from '../types/inventory-add-book.types';
import { parseList, parseObject, readJsonSafe } from '../utils/inventory-add-book.shared';

export async function ensureCategoryIds(
  apiBase: string,
  input: {
    itemType?: 'book' | 'product';
    mainCategoryId?: string;
    subCategoryId?: string;
    mainCategoryName?: string;
    subCategoryName?: string;
  },
  createdResources?: CreatedResource[],
): Promise<{ categoryId?: number; subCategoryId?: number }> {
  const itemType = input.itemType ?? 'book';
  const normalizedMainName = input.mainCategoryName?.trim();
  const normalizedSubName = input.subCategoryName?.trim();
  let categoryId = input.mainCategoryId ? Number(input.mainCategoryId) : undefined;
  let subCategoryId = input.subCategoryId ? Number(input.subCategoryId) : undefined;

  const categoriesResponse = await fetch(`${apiBase}/categories?itemType=${itemType}`, {
    credentials: 'include',
  });
  const rootCategories = parseList<CategoryOption>(await readJsonSafe(categoriesResponse));

  if (!categoryId && normalizedMainName) {
    const existingMain = rootCategories.find(
      (item) => String(item.name ?? '').trim().toLowerCase() === normalizedMainName.toLowerCase(),
    );
    if (existingMain?.id) {
      categoryId = Number(existingMain.id);
    } else {
      const createMainResponse = await fetch(`${apiBase}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: normalizedMainName, itemType }),
      });
      if (createMainResponse.ok) {
        const createdMain = parseObject<CategoryOption>(await readJsonSafe(createMainResponse));
        if (createdMain?.id) {
          categoryId = Number(createdMain.id);
          createdResources?.push({ endpoint: '/categories', id: categoryId });
        }
      }
    }
  }

  if (!subCategoryId && categoryId && normalizedSubName) {
    const mainCategory = rootCategories.find((item) => Number(item.id) === categoryId);
    const children = Array.isArray(mainCategory?.children) ? mainCategory.children : [];
    const existingSub = children.find(
      (child) => String(child.name ?? '').trim().toLowerCase() === normalizedSubName.toLowerCase(),
    );
    if (existingSub?.id) {
      subCategoryId = Number(existingSub.id);
    } else {
      const createSubResponse = await fetch(`${apiBase}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: normalizedSubName, parentId: categoryId, itemType }),
      });
      if (createSubResponse.ok) {
        const createdSub = parseObject<CategoryOption>(await readJsonSafe(createSubResponse));
        if (createdSub?.id) {
          subCategoryId = Number(createdSub.id);
          createdResources?.push({ endpoint: '/categories', id: subCategoryId });
        }
      }
    }
  }

  return { categoryId, subCategoryId };
}
