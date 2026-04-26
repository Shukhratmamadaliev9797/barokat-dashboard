import { Category } from '../entities/category.entity';

export function buildCategoryTree(categories: Category[]): Category[] {
  const map = new Map<number, Category>();
  const roots: Category[] = [];

  for (const category of categories) {
    category.children = [];
    map.set(category.id, category);
  }

  for (const category of categories) {
    if (!category.parentId) {
      roots.push(category);
      continue;
    }

    const parent = map.get(category.parentId);
    if (parent) {
      parent.children.push(category);
    }
  }

  return roots;
}
