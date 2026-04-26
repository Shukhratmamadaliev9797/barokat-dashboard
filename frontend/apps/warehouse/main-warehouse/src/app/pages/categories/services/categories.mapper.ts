import type { InventoryListRow } from '../../books/services/inventory-data.api';
import type { CategoryApiRow, CategoryRow } from '../types/categories.types';

export function mapCategoryRows(
  categories: CategoryApiRow[],
  bookRows: InventoryListRow[],
  productRows: InventoryListRow[],
): CategoryRow[] {
  const inventoryRows = [...bookRows, ...productRows];
  const hasNestedChildren = categories.some(
    (row) => Array.isArray(row.children) && row.children.length > 0,
  );

  if (hasNestedChildren) {
    return categories.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      itemType: row.itemType,
      isHomeVisible: row.isHomeVisible === true,
      parentId: row.parentId ?? null,
      parentName: '-',
      linkedCount: inventoryRows.filter((item) => item.mainCategory === row.name).length,
      childrenCount: Array.isArray(row.children) ? row.children.length : 0,
      createdAt: row.createdAt,
      children: (row.children ?? []).map((child) => ({
        id: child.id,
        name: child.name,
        slug: child.slug,
        itemType: child.itemType,
        isHomeVisible: child.isHomeVisible === true,
        parentId: row.id,
        parentName: row.name,
        linkedCount: inventoryRows.filter((item) => item.subCategory === child.name).length,
        childrenCount: Array.isArray(child.children) ? child.children.length : 0,
        createdAt: child.createdAt,
        children: [],
      })),
    }));
  }

  const nameMap = new Map(categories.map((row) => [row.id, row.name]));
  const childrenMap = new Map<number, CategoryApiRow[]>();
  categories.forEach((row) => {
    if (!row.parentId) return;
    const current = childrenMap.get(row.parentId) ?? [];
    current.push(row);
    childrenMap.set(row.parentId, current);
  });

  return categories
    .filter((row) => !row.parentId)
    .map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      itemType: row.itemType,
      isHomeVisible: row.isHomeVisible === true,
      parentId: null,
      parentName: '-',
      linkedCount: inventoryRows.filter((item) => item.mainCategory === row.name).length,
      childrenCount: (childrenMap.get(row.id) ?? []).length,
      createdAt: row.createdAt,
      children: (childrenMap.get(row.id) ?? []).map((child) => ({
        id: child.id,
        name: child.name,
        slug: child.slug,
        itemType: child.itemType,
        isHomeVisible: child.isHomeVisible === true,
        parentId: child.parentId ?? null,
        parentName: nameMap.get(child.parentId ?? 0) ?? row.name,
        linkedCount: inventoryRows.filter((item) => item.subCategory === child.name).length,
        childrenCount: 0,
        createdAt: child.createdAt,
        children: [],
      })),
    }));
}
