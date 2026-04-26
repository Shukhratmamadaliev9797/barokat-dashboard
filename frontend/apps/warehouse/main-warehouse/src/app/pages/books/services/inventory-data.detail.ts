import type {
  BaseItem,
  BatchItem,
  BookItem,
  CategoryItem,
  InventoryDetail,
  InventoryEditData,
  SupplierItem,
  VariantItem,
} from './inventory-data.types';
import { apiBase, fetchInventoryBatches, fetchList } from './inventory-data.shared';
import { mapInventoryDetail, mapInventoryEditData } from './inventory-data.detail.mapper';

async function fetchVariantById(id: number): Promise<VariantItem | null> {
  const response = await fetch(`${apiBase()}/book-variants/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  return (await response.json().catch(() => null)) as VariantItem | null;
}

export async function loadInventoryDetail(id: number): Promise<InventoryDetail | null> {
  const [variant, books, categories, authors, publishers, languages, suppliers, batches] =
    await Promise.all([
      fetchVariantById(id),
      fetchList<BookItem>('/books'),
      fetchList<CategoryItem>('/categories'),
      fetchList<BaseItem>('/authors'),
      fetchList<BaseItem>('/publishers'),
      fetchList<BaseItem>('/languages'),
      fetchList<SupplierItem>('/suppliers'),
      fetchInventoryBatches<BatchItem>(),
    ]);
  if (!variant) return null;
  return mapInventoryDetail(variant, {
    books,
    categories,
    authors,
    publishers,
    languages,
    suppliers,
    batches,
  });
}

export async function loadInventoryEditData(id: number): Promise<InventoryEditData | null> {
  const [variant, books, categories, authors, publishers, languages] = await Promise.all([
    fetchVariantById(id),
    fetchList<BookItem>('/books'),
    fetchList<CategoryItem>('/categories'),
    fetchList<BaseItem>('/authors'),
    fetchList<BaseItem>('/publishers'),
    fetchList<BaseItem>('/languages'),
  ]);
  if (!variant) return null;
  return mapInventoryEditData(variant, {
    books,
    categories,
    authors,
    publishers,
    languages,
  });
}
