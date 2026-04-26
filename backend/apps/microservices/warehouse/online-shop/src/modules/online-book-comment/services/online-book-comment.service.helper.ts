import { Repository, SelectQueryBuilder } from 'typeorm';
import { ListOnlineBookCommentDto } from '../dto/list-online-book-comment.dto';
import { OnlineBookComment } from '../entities/online-book-comment.entity';

export type OnlineBookCommentWithAuthor = OnlineBookComment & {
  authorName?: string | null;
  bookTitle?: string | null;
};

export function buildOnlineBookCommentBaseQuery(
  repo: Repository<OnlineBookComment>,
): SelectQueryBuilder<OnlineBookComment> {
  return repo
    .createQueryBuilder('c')
    .leftJoin('online_client', 'oc', 'oc.id = c.client_id AND oc."isActive" = true')
    .leftJoin('book', 'b', 'b.id = c.book_id')
    .leftJoin('book_variant', 'bv', 'bv.id = c.book_variant_id')
    .addSelect('oc.customer_name', 'author_name')
    .addSelect(
      "COALESCE(NULLIF(b.product_name, ''), NULLIF(b.title, ''), NULLIF(bv.code::text, ''), NULLIF(bv.barcode, ''))",
      'book_title',
    )
    .where('c."isActive" = :isActive', { isActive: true });
}

export function mapOnlineBookCommentsWithAuthor(
  entities: OnlineBookComment[],
  raw: Array<Record<string, unknown>>,
): OnlineBookCommentWithAuthor[] {
  return entities.map((item, index) =>
    Object.assign(item, {
      authorName: (raw[index]?.author_name as string | null | undefined) ?? null,
      bookTitle: (raw[index]?.book_title as string | null | undefined)?.trim() || null,
    }),
  );
}

export function applyOnlineBookCommentFilters(
  qb: SelectQueryBuilder<OnlineBookComment>,
  query: ListOnlineBookCommentDto,
): void {
  if (query.bookId) qb.andWhere('c.book_id = :bookId', { bookId: query.bookId });
  if (query.bookVariantId) {
    qb.andWhere('c.book_variant_id = :bookVariantId', {
      bookVariantId: query.bookVariantId,
    });
  }
  if (query.clientId) {
    qb.andWhere('c.client_id = :clientId', { clientId: query.clientId });
  }
  if (query.status) qb.andWhere('c.status = :status', { status: query.status });
}

export async function getPublicRatingSummaryByBookIds(
  repo: Repository<OnlineBookComment>,
  bookIds: number[],
): Promise<Array<{ bookId: number; averageRating: number; reviewsCount: number }>> {
  const normalizedIds = Array.from(
    new Set(
      bookIds
        .map((value) => Number(value))
        .filter((value) => Number.isInteger(value) && value > 0),
    ),
  );
  if (normalizedIds.length === 0) return [];

  const rows = await repo
    .createQueryBuilder('c')
    .select('c.book_id', 'book_id')
    .addSelect('AVG(c.rating)', 'avg_rating')
    .addSelect('COUNT(c.id)', 'reviews_count')
    .where('c."isActive" = :isActive', { isActive: true })
    .andWhere('c.status = :status', { status: 'approved' })
    .andWhere('c.rating IS NOT NULL')
    .andWhere('c.book_id IN (:...bookIds)', { bookIds: normalizedIds })
    .groupBy('c.book_id')
    .getRawMany<{
      book_id: string;
      avg_rating: string;
      reviews_count: string;
    }>();

  return rows.map((row) => ({
    bookId: Number(row.book_id),
    averageRating: Number(Number(row.avg_rating).toFixed(2)),
    reviewsCount: Number(row.reviews_count),
  }));
}
