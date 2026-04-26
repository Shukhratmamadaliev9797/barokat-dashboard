import type { CategoryOption } from '../components/category-options';

export function mapApiCategories(payload: unknown): CategoryOption[] {
  const source = Array.isArray(payload)
    ? payload
    : payload &&
        typeof payload === 'object' &&
        Array.isArray((payload as { data?: unknown }).data)
      ? (payload as { data: Record<string, unknown>[] }).data
      : [];

  return source.map((item: Record<string, unknown>) => ({
    id: String(item.id),
    name: String(item.name ?? ''),
    children: Array.isArray(item.children)
      ? item.children.map((child: Record<string, unknown>) => ({
          id: String(child.id),
          name: String(child.name ?? ''),
        }))
      : [],
  }));
}

export function findCategoryByName(
  list: CategoryOption[],
  query: string,
): CategoryOption | undefined {
  return list.find(
    (item) => item.name.toLowerCase() === query.trim().toLowerCase(),
  );
}

export function filterCategoriesByQuery(
  list: CategoryOption[],
  query: string,
): CategoryOption[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return list;
  return list.filter((item) =>
    item.name.toLowerCase().includes(normalizedQuery),
  );
}
