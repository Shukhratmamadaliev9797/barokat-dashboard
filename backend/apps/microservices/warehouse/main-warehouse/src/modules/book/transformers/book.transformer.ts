import type { BookResponseDto } from '../dto/book-response.dto';
import type { Book } from '../entities/book.entity';

export function toBookResponse(book: Book): BookResponseDto {
  return {
    id: book.id,
    title: book.title,
    slug: book.slug,
    description: book.description ?? null,
    itemType: book.itemType,
    marking: book.marking ?? null,
    unit: book.unit ?? null,
    productName: book.productName ?? null,
    createdAt: book.createdAt,
    updatedAt: book.updatedAt,
  };
}
