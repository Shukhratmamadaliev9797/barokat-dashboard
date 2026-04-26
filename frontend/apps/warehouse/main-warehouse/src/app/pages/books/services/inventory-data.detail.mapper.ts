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
import { flattenCategories, parseMoney, toInputMoney, toNameMap } from './inventory-data.shared';

function mapImageUrls(variant: VariantItem): string[] {
  if (Array.isArray(variant.imageUrls)) {
    return variant.imageUrls
      .map((value) => String(value ?? '').trim())
      .filter(Boolean);
  }
  return variant.imageUrl ? [String(variant.imageUrl).trim()] : [];
}

function toNumber(value: unknown) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
}

export function mapInventoryDetail(
  variant: VariantItem,
  input: {
    books: BookItem[];
    categories: CategoryItem[];
    authors: BaseItem[];
    publishers: BaseItem[];
    languages: BaseItem[];
    suppliers: SupplierItem[];
    batches: BatchItem[];
  },
): InventoryDetail {
  const bookById = new Map<number, BookItem>(
    input.books.map((item) => [Number(item.id), item]),
  );
  const categoryById = toNameMap(flattenCategories(input.categories));
  const authorById = toNameMap(input.authors);
  const publisherById = toNameMap(input.publishers);
  const languageById = toNameMap(input.languages);
  const supplierById = new Map<number, SupplierItem>(
    input.suppliers.map((item) => [Number(item.id), item]),
  );
  const selectedBook = bookById.get(Number(variant.bookId));
  const relatedBatches = input.batches
    .filter((item) => Number(item.bookVariantId) === Number(variant.id))
    .sort(
      (a, b) =>
        new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime(),
    )
    .map((item) => {
      const supplier = item.supplierId
        ? supplierById.get(Number(item.supplierId))
        : undefined;
      const costPriceValue = toNumber(item.costPrice ?? item.purchasePrice ?? 0);
      return {
        id: Number(item.id),
        purchaseReceiptId: toNumber(item.purchaseReceiptId ?? item.purchase_receipt_id ?? 0),
        quantity: toNumber(item.quantity ?? item.remainingQuantity ?? 0),
        costPrice: parseMoney(String(item.costPrice ?? item.purchasePrice ?? '0')),
        costPriceValue,
        purchaseCurrency: item.purchaseCurrency ?? 'UZS',
        salePrice: parseMoney(String(item.salePrice ?? item.sellingPrice ?? '0')),
        wholesalePrice: parseMoney(String(item.wholesalePrice ?? item.averagePrice ?? '0')),
        retailPrice: parseMoney(String(item.retailPrice ?? '0')),
        receivedAt: item.receivedAt,
        supplierName: supplier?.name ?? '-',
        supplierTelephone: supplier?.telephone ?? '-',
        supplierAddress: supplier?.address ?? '-',
      };
    });

  return {
    id: Number(variant.id),
    itemType: selectedBook?.itemType === 'product' ? 'product' : 'book',
    code: variant.code,
    title: selectedBook?.title ?? '-',
    description: selectedBook?.description ?? '-',
    author: variant.authorId ? (authorById.get(Number(variant.authorId)) ?? '-') : '-',
    publisher: variant.publisherId ? (publisherById.get(Number(variant.publisherId)) ?? '-') : '-',
    coverType: variant.coverType ? String(variant.coverType) : '-',
    format: variant.format ? String(variant.format) : '-',
    writtenLanguage: variant.writtenLanguageId
      ? (languageById.get(Number(variant.writtenLanguageId)) ?? '-')
      : '-',
    contentLanguage: variant.contentLanguageId
      ? (languageById.get(Number(variant.contentLanguageId)) ?? '-')
      : '-',
    mainCategory: variant.categoryId ? (categoryById.get(Number(variant.categoryId)) ?? '-') : '-',
    subCategory: variant.subCategoryId
      ? (categoryById.get(Number(variant.subCategoryId)) ?? '-')
      : '-',
    marking: selectedBook?.marking ? String(selectedBook.marking) : '-',
    barcode: variant.barcode ?? '-',
    barcodeType: variant.barcodeType ?? '-',
    pageCount: variant.pageCount ? String(variant.pageCount) : '-',
    imageUrls: mapImageUrls(variant),
    retailPrice: parseMoney(variant.retailPrice),
    averagePrice: parseMoney(variant.averagePrice),
    wholesalePrice: parseMoney(variant.wholesalePrice),
    isNewBook: Boolean(variant.isNewBook),
    hideFromWebApp: Boolean(variant.hideFromWebApp),
    isBestSeller: Boolean(variant.isBestSeller),
    createdAt: variant.createdAt,
    batches: relatedBatches,
  };
}

export function mapInventoryEditData(
  variant: VariantItem,
  input: {
    books: BookItem[];
    categories: CategoryItem[];
    authors: BaseItem[];
    publishers: BaseItem[];
    languages: BaseItem[];
  },
): InventoryEditData {
  const selectedBook = input.books.find(
    (book) => Number(book.id) === Number(variant.bookId),
  );
  const categoryById = toNameMap(flattenCategories(input.categories));
  const authorById = toNameMap(input.authors);
  const publisherById = toNameMap(input.publishers);
  const languageById = toNameMap(input.languages);

  return {
    variantId: Number(variant.id),
    bookId: Number(variant.bookId),
    title: selectedBook?.title ?? '',
    description: selectedBook?.description ?? '',
    code: variant.code ?? '',
    author: variant.authorId ? (authorById.get(Number(variant.authorId)) ?? '') : '',
    publisher: variant.publisherId ? (publisherById.get(Number(variant.publisherId)) ?? '') : '',
    coverType: variant.coverType ? String(variant.coverType) : 'yumshoq',
    format: variant.format ? String(variant.format) : '',
    writtenLanguage: variant.writtenLanguageId
      ? (languageById.get(Number(variant.writtenLanguageId)) ?? '')
      : '',
    contentLanguage: variant.contentLanguageId
      ? (languageById.get(Number(variant.contentLanguageId)) ?? '')
      : '',
    mainCategory: variant.categoryId ? (categoryById.get(Number(variant.categoryId)) ?? '') : '',
    subCategory: variant.subCategoryId
      ? (categoryById.get(Number(variant.subCategoryId)) ?? '')
      : '',
    barcode: variant.barcode ?? '',
    barcodeType: variant.barcodeType ?? 'book_barcode',
    pageCount: variant.pageCount ? String(variant.pageCount) : '',
    imageUrls: mapImageUrls(variant),
    warningQuantity: variant.warningQuantity ? String(variant.warningQuantity) : '',
    isNewBook: Boolean(variant.isNewBook),
    hideFromWebApp: Boolean(variant.hideFromWebApp),
    isBestSeller: Boolean(variant.isBestSeller),
    retailPrice: toInputMoney(variant.retailPrice ?? variant.price),
    averagePrice: toInputMoney(variant.averagePrice ?? variant.price),
    wholesalePrice: toInputMoney(variant.wholesalePrice ?? variant.price),
  };
}
