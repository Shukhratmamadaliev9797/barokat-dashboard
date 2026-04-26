import type { BookVariantResponseDto } from '../dto/book-variant-response.dto';
import type { BookVariant } from '../entities/book-variant.entity';

export function toBookVariantResponse(
  item: BookVariant,
): BookVariantResponseDto {
  return {
    id: item.id,
    variantNumber: item.variantNumber,
    bookId: item.bookId,
    authorId: item.authorId ?? null,
    publisherId: item.publisherId ?? null,
    categoryId: item.categoryId ?? null,
    subCategoryId: item.subCategoryId ?? null,
    coverType: item.coverType ?? null,
    writtenLanguageId: item.writtenLanguageId ?? null,
    contentLanguageId: item.contentLanguageId ?? null,
    format: item.format ?? null,
    code: item.code,
    barcode: item.barcode ?? null,
    barcodeType: item.barcodeType ?? null,
    pageCount: item.pageCount ?? null,
    isNewBook: item.isNewBook,
    hideFromWebApp: item.hideFromWebApp,
    isBestSeller: item.isBestSeller,
    warningQuantity: item.warningQuantity ?? null,
    imageUrls: item.imageUrls ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
