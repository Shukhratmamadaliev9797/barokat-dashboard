import { fetchInventoryBatches, fetchList } from '../../books/services/inventory-data.shared';
import type { BatchItem, BookItem, VariantItem } from '../../books/services/inventory-data.types';
import { normalizeItemType, toNumber } from './product-akt-sverka.api.helpers';
import type { ProductAktSverkaListRow } from './product-akt-sverka.api.types';

export async function fetchProductAktSverkaList(): Promise<
  ProductAktSverkaListRow[]
> {
  const [variants, books, batches] = await Promise.all([
    fetchList<VariantItem>('/book-variants'),
    fetchList<BookItem>('/books'),
    fetchInventoryBatches<BatchItem>(),
  ]);

  const stockByVariant = new Map<number, number>();
  batches.forEach((batch) => {
    const variantId = toNumber(batch.bookVariantId);
    const quantity = toNumber(batch.quantity ?? batch.remainingQuantity ?? 0);
    stockByVariant.set(
      variantId,
      (stockByVariant.get(variantId) ?? 0) + quantity,
    );
  });

  const booksById = new Map<number, BookItem>();
  books.forEach((book) => booksById.set(toNumber(book.id), book));

  return variants
    .map((variant) => {
      const variantId = toNumber(variant.id);
      const book = booksById.get(toNumber(variant.bookId));
      const title = String(book?.title ?? '').trim() || `Variant #${variantId}`;
      return {
        id: variantId,
        title,
        code: String(variant.code ?? '').trim() || '-',
        itemType: normalizeItemType(book?.itemType),
        totalStock: stockByVariant.get(variantId) ?? 0,
      } satisfies ProductAktSverkaListRow;
    })
    .sort((left, right) => left.title.localeCompare(right.title, 'uz'));
}
