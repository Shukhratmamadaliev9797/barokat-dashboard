import type {
  BaseItem,
  BatchItem,
  BookItem,
  CategoryItem,
  InventoryListRow,
  VariantItem,
} from './inventory-data.types';
import {
  fetchInventoryBatches,
  fetchList,
  flattenCategories,
  toNameMap,
} from './inventory-data.shared';

function toNumber(value: unknown) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
}

function pickPreviewImageUrl(variant: VariantItem): string {
  if (Array.isArray(variant.imageUrls)) {
    const firstUrl = variant.imageUrls
      .map((value) => String(value ?? '').trim())
      .find(Boolean);
    if (firstUrl) return firstUrl;
  }
  return String(variant.imageUrl ?? '').trim();
}

function pickBookPreviewImageUrl(book: BookItem | undefined): string {
  if (!book) return '';
  const rawUrls = (book as { imageUrls?: unknown }).imageUrls;
  if (Array.isArray(rawUrls)) {
    const firstUrl = rawUrls
      .map((value) => String(value ?? '').trim())
      .find(Boolean);
    if (firstUrl) return firstUrl;
  }
  return String((book as { imageUrl?: unknown }).imageUrl ?? '').trim();
}

export async function loadInventoryRows(
  itemType: 'book' | 'product' = 'book',
): Promise<InventoryListRow[]> {
  const [variants, books, categories, batches, authors, publishers] =
    await Promise.all([
      fetchList<VariantItem>('/book-variants'),
      fetchList<BookItem>('/books'),
      fetchList<CategoryItem>('/categories'),
      fetchInventoryBatches<BatchItem>(),
      fetchList<BaseItem>('/authors'),
      fetchList<BaseItem>('/publishers'),
    ]);

  const selectedBookIds = new Set(
    books
      .filter((item) => String(item.itemType ?? 'book') === itemType)
      .map((item) => Number(item.id)),
  );
  const bookById = new Map<number, BookItem>(
    books.map((item) => [Number(item.id), item]),
  );
  const authorName = toNameMap(authors);
  const publisherName = toNameMap(publishers);
  const categoryName = toNameMap(flattenCategories(categories));
  const stockByVariant = new Map<number, number>();
  const batchCountByVariant = new Map<number, number>();
  const incomingByVariant = new Map<number, number>();
  const latestByVariant = new Map<
    number,
    { receivedAt: number; price: number; currency: string }
  >();

  batches.forEach((item) => {
    const key = Number(item.bookVariantId);
    const quantity = toNumber(item.quantity ?? item.remainingQuantity ?? 0);
    const unitCost = toNumber(item.costPrice ?? item.purchasePrice ?? 0);
    const currency = String(item.purchaseCurrency ?? 'UZS');
    const receivedAtTime = new Date(item.receivedAt ?? '').getTime();

    stockByVariant.set(key, (stockByVariant.get(key) ?? 0) + quantity);
    batchCountByVariant.set(key, (batchCountByVariant.get(key) ?? 0) + 1);
    incomingByVariant.set(
      key,
      (incomingByVariant.get(key) ?? 0) + quantity * unitCost,
    );

    if (!Number.isNaN(receivedAtTime)) {
      const current = latestByVariant.get(key);
      if (!current || receivedAtTime >= current.receivedAt) {
        latestByVariant.set(key, {
          receivedAt: receivedAtTime,
          price: unitCost,
          currency,
        });
      }
    }
  });

  return variants
    .filter((item) => selectedBookIds.has(Number(item.bookId)))
    .map((item) => {
      const selectedBook = bookById.get(Number(item.bookId));
      const variantPreviewImageUrl = pickPreviewImageUrl(item);
      const previewImageUrl =
        variantPreviewImageUrl || pickBookPreviewImageUrl(selectedBook);

      return {
        id: Number(item.id),
        code: item.code ? String(item.code).trim() : '-',
        previewImageUrl,
        title: selectedBook?.title ? String(selectedBook.title) : '-',
        author: item.authorId
          ? (authorName.get(Number(item.authorId)) ?? '-')
          : '-',
        publisher: item.publisherId
          ? (publisherName.get(Number(item.publisherId)) ?? '-')
          : '-',
        mainCategory: item.categoryId
          ? (categoryName.get(Number(item.categoryId)) ?? '-')
          : '-',
        subCategory: item.subCategoryId
          ? (categoryName.get(Number(item.subCategoryId)) ?? '-')
          : '-',
        hideFromWebApp: Boolean(item.hideFromWebApp),
        batchCount: batchCountByVariant.get(Number(item.id)) ?? 0,
        totalStock: stockByVariant.get(Number(item.id)) ?? 0,
        totalIncomingAmount: incomingByVariant.get(Number(item.id)) ?? 0,
        latestCostPrice: latestByVariant.get(Number(item.id))?.price ?? 0,
        latestCurrency: latestByVariant.get(Number(item.id))?.currency ?? 'UZS',
        barcode: item.barcode ?? '-',
      };
    });
}
