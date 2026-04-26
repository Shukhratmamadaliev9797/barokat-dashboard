import { BookCollection } from '../entities/book-collection.entity';
import { BookCollectionItem } from '../entities/book-collection-item.entity';
import {
  BookCollectionItemResponseDto,
  BookCollectionResponseDto,
} from '../dto/book-collection-response.dto';

function isActiveNow(
  startsAt?: Date,
  endsAt?: Date,
): boolean {
  const now = Date.now();
  const startOk = !startsAt || startsAt.getTime() <= now;
  const endOk = !endsAt || endsAt.getTime() >= now;
  return startOk && endOk;
}

export function toBookCollectionItemResponse(
  item: BookCollectionItem,
): BookCollectionItemResponseDto {
  return {
    id: item.id,
    bookVariantId: item.bookVariantId,
    sortOrder: item.sortOrder,
  };
}

export function toBookCollectionResponse(
  collection: BookCollection,
  items: BookCollectionItem[] = [],
): BookCollectionResponseDto {
  return {
    id: collection.id,
    name: collection.name,
    slug: collection.slug,
    description: collection.description ?? null,
    imageUrl: collection.imageUrl ?? null,
    itemType: collection.itemType,
    startsAt: collection.startsAt ?? null,
    endsAt: collection.endsAt ?? null,
    sortOrder: collection.sortOrder ?? 0,
    isActiveNow: isActiveNow(
      collection.startsAt,
      collection.endsAt,
    ),
    itemCount: items.length,
    items: items.map(toBookCollectionItemResponse),
    createdAt: collection.createdAt,
    updatedAt: collection.updatedAt,
  };
}
