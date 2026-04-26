import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  type OnlineOrderStatus,
  OnlineOrder,
} from '../../online-order/entities/online-order.entity';
import { OnlineOrderLine } from '../../online-order/entities/online-order-line.entity';
import { CreateOnlineBookCommentDto } from '../dto/create-online-book-comment.dto';
import { ListOnlineBookCommentDto } from '../dto/list-online-book-comment.dto';
import { UpdateOnlineBookCommentStatusDto } from '../dto/update-online-book-comment-status.dto';
import { UpdatePublicOnlineBookCommentDto } from '../dto/update-public-online-book-comment.dto';
import { OnlineBookComment } from '../entities/online-book-comment.entity';
import {
  applyOnlineBookCommentFilters,
  buildOnlineBookCommentBaseQuery,
  getPublicRatingSummaryByBookIds,
  mapOnlineBookCommentsWithAuthor,
  type OnlineBookCommentWithAuthor,
} from './online-book-comment.service.helper';

@Injectable()
export class OnlineBookCommentService {
  private static readonly REVIEW_ELIGIBLE_ORDER_STATUSES: OnlineOrderStatus[] =
    ['paid', 'delivered', 'returned'];

  constructor(
    @InjectRepository(OnlineBookComment)
    private readonly repo: Repository<OnlineBookComment>,
    @InjectRepository(OnlineOrderLine)
    private readonly orderLineRepo: Repository<OnlineOrderLine>,
  ) {}

  async canClientReviewPurchasedBook(input: {
    clientId: number;
    bookId: number;
    bookVariantId?: number | null;
  }): Promise<boolean> {
    const bookVariantId =
      Number.isInteger(Number(input.bookVariantId)) &&
      Number(input.bookVariantId) > 0
        ? Number(input.bookVariantId)
        : null;

    const qb = this.orderLineRepo
      .createQueryBuilder('line')
      .innerJoin(OnlineOrder, 'ord', 'ord.id = line.order_id')
      .innerJoin('book_variant', 'bv', 'bv.id = line.book_variant_id')
      .where('ord.client_id = :clientId', { clientId: input.clientId })
      .andWhere('ord.status IN (:...statuses)', {
        statuses: OnlineBookCommentService.REVIEW_ELIGIBLE_ORDER_STATUSES,
      })
      .andWhere('ord."isActive" = true')
      .andWhere('ord."deletedAt" IS NULL')
      .andWhere('line."isActive" = true')
      .andWhere('line."deletedAt" IS NULL')
      .andWhere('bv."isActive" = true')
      .andWhere('bv."deletedAt" IS NULL')
      .andWhere('bv.book_id = :bookId', { bookId: input.bookId });

    if (bookVariantId) {
      qb.andWhere('line.book_variant_id = :bookVariantId', { bookVariantId });
    }

    const purchased = await qb.select('line.id').limit(1).getExists();
    return purchased;
  }

  private async assertClientCanReviewPurchasedBook(input: {
    clientId: number;
    bookId: number;
    bookVariantId?: number | null;
  }): Promise<void> {
    const purchased = await this.canClientReviewPurchasedBook(input);
    if (purchased) return;

    throw new BadRequestException(
      'Faqat sotib olingan mahsulot(kitob) uchun sharh qoldirish mumkin',
    );
  }

  async findAll(
    query: ListOnlineBookCommentDto,
  ): Promise<OnlineBookCommentWithAuthor[]> {
    const qb = buildOnlineBookCommentBaseQuery(this.repo)
      .orderBy('c.createdAt', 'DESC')
      .addOrderBy('c.id', 'DESC');
    applyOnlineBookCommentFilters(qb, query);

    qb.take(Math.max(1, query.take ?? 20));
    qb.skip(Math.max(0, query.skip ?? 0));

    const { entities, raw } = await qb.getRawAndEntities();
    return mapOnlineBookCommentsWithAuthor(
      entities,
      raw as Array<Record<string, unknown>>,
    );
  }

  findPublicByBook(
    bookId: number,
    bookVariantId?: number,
  ): Promise<OnlineBookCommentWithAuthor[]> {
    return this.findAll({
      bookId,
      bookVariantId,
      status: 'approved',
      take: 100,
      skip: 0,
    });
  }

  async findPublicMine(
    bookId: number,
    clientId: number,
  ): Promise<OnlineBookCommentWithAuthor | null> {
    const existing = await this.repo.findOne({
      where: {
        clientId,
        bookId,
        isActive: true,
      },
      select: ['id'],
      order: { id: 'DESC' },
    });

    if (!existing?.id) return null;
    return this.findOne(existing.id);
  }

  async findOne(id: number): Promise<OnlineBookCommentWithAuthor> {
    const qb = buildOnlineBookCommentBaseQuery(this.repo)
      .andWhere('c.id = :id', { id })
      .take(1);
    const { entities, raw } = await qb.getRawAndEntities();
    const found = mapOnlineBookCommentsWithAuthor(
      entities,
      raw as Array<Record<string, unknown>>,
    )[0];
    if (!found) throw new NotFoundException('Comment topilmadi');
    return found;
  }

  async createPublic(
    dto: CreateOnlineBookCommentDto,
  ): Promise<OnlineBookCommentWithAuthor> {
    await this.assertClientCanReviewPurchasedBook({
      clientId: dto.clientId,
      bookId: dto.bookId,
      bookVariantId: dto.bookVariantId ?? null,
    });

    const existing = await this.repo.findOne({
      where: {
        clientId: dto.clientId,
        bookId: dto.bookId,
        isActive: true,
      },
      select: ['id', 'bookVariantId', 'rating', 'comment'],
    });

    if (existing) {
      // Idempotent create for public flow: reuse and refresh existing review
      // instead of hard-failing with duplicate error.
      existing.bookVariantId =
        dto.bookVariantId ?? existing.bookVariantId ?? null;
      existing.rating = dto.rating ?? null;
      existing.comment = dto.comment.trim();
      existing.status = 'pending';
      existing.moderatedAt = null;
      existing.moderatedByUserId = null;
      existing.rejectionReason = null;

      const updated = await this.repo.save(existing);
      return this.findOne(updated.id);
    }

    const entity = this.repo.create({
      clientId: dto.clientId,
      bookId: dto.bookId,
      bookVariantId: dto.bookVariantId ?? null,
      rating: dto.rating ?? null,
      comment: dto.comment.trim(),
      status: 'pending',
    });

    const created = await this.repo.save(entity);
    return this.findOne(created.id);
  }

  async updatePublic(
    dto: UpdatePublicOnlineBookCommentDto,
  ): Promise<OnlineBookCommentWithAuthor> {
    await this.assertClientCanReviewPurchasedBook({
      clientId: dto.clientId,
      bookId: dto.bookId,
      bookVariantId: dto.bookVariantId ?? null,
    });

    const existing = await this.repo.findOne({
      where: {
        clientId: dto.clientId,
        bookId: dto.bookId,
        isActive: true,
      },
    });

    if (!existing) {
      throw new BadRequestException(
        'Avval ushbu kitob uchun sharh yozishingiz kerak',
      );
    }

    existing.bookVariantId =
      dto.bookVariantId ?? existing.bookVariantId ?? null;
    existing.rating = dto.rating ?? null;
    existing.comment = dto.comment.trim();
    existing.status = 'pending';
    existing.moderatedAt = null;
    existing.moderatedByUserId = null;
    existing.rejectionReason = null;

    const saved = await this.repo.save(existing);
    return this.findOne(saved.id);
  }

  async updateStatus(
    id: number,
    dto: UpdateOnlineBookCommentStatusDto,
    actorUserId?: string,
  ): Promise<OnlineBookCommentWithAuthor> {
    const comment = await this.repo.findOne({ where: { id, isActive: true } });
    if (!comment) throw new NotFoundException('Comment topilmadi');

    comment.status = dto.status;
    comment.moderatedByUserId = actorUserId ?? null;
    comment.moderatedAt = new Date();
    comment.rejectionReason =
      dto.status === 'rejected' ? dto.rejectionReason?.trim() || null : null;

    const saved = await this.repo.save(comment);
    return this.findOne(saved.id);
  }

  async archive(id: number, actorUserId?: string): Promise<void> {
    const comment = await this.repo.findOne({ where: { id, isActive: true } });
    if (!comment) throw new NotFoundException('Comment topilmadi');
    if (comment.status !== 'rejected') {
      throw new BadRequestException(
        'Faqat rad etilgan sharhni arxivlash mumkin',
      );
    }

    comment.isActive = false;
    comment.deletedAt = new Date();
    comment.deletedBy = actorUserId ?? 'system';
    await this.repo.save(comment);
  }

  async getPublicRatingSummaryByBookIds(
    bookIds: number[],
  ): Promise<
    Array<{ bookId: number; averageRating: number; reviewsCount: number }>
  > {
    return getPublicRatingSummaryByBookIds(this.repo, bookIds);
  }
}
