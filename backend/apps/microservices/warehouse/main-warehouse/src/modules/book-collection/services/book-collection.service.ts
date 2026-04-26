import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { mkdir, writeFile } from 'fs/promises';
import { extname, join } from 'path';
import { randomBytes } from 'crypto';
import { BookVariant } from '../../book-variant/entities/book-variant.entity';
import { type BookItemType } from '../../book/entities/book.entity';
import { buildBookSlug } from '../../book/helpers/book-slug.helper';
import { resolveUploadsRoot } from '../../../uploads-path.util';
import { BookCollectionQueryDto } from '../dto/book-collection-query.dto';
import { CreateBookCollectionDto } from '../dto/create-book-collection.dto';
import { UpdateBookCollectionDto } from '../dto/update-book-collection.dto';
import { BookCollectionItem } from '../entities/book-collection-item.entity';
import { BookCollection } from '../entities/book-collection.entity';

type ActiveVariantRow = { id: string };

@Injectable()
export class BookCollectionService {
  constructor(
    @InjectRepository(BookCollection)
    private readonly collectionRepo: Repository<BookCollection>,
    @InjectRepository(BookCollectionItem)
    private readonly itemRepo: Repository<BookCollectionItem>,
    @InjectRepository(BookVariant)
    private readonly variantRepo: Repository<BookVariant>,
  ) {}

  private normalizeIds(ids: number[]): number[] {
    return [...new Set(ids.map((value) => Number(value)).filter((value) => Number.isInteger(value) && value > 0))];
  }

  private ensureDateRange(startsAt?: Date, endsAt?: Date): void {
    if (startsAt && endsAt && startsAt.getTime() > endsAt.getTime()) {
      throw new BadRequestException('startsAt endsAt dan katta bo`lishi mumkin emas');
    }
  }

  private async uniqueSlug(baseSlug: string, ignoreId?: number): Promise<string> {
    let slug = baseSlug;
    let suffix = 2;
    while (true) {
      const exists = await this.collectionRepo.findOne({
        where: { slug },
      });
      if (!exists || exists.id === ignoreId) return slug;
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }
  }

  private async assertVariantsExistAndMatchItemType(
    variantIds: number[],
    _itemType: BookItemType,
  ): Promise<void> {
    if (variantIds.length === 0) return;

    const rows = (await this.variantRepo.manager.query(
      `
      SELECT bv.id::text AS id
      FROM book_variant bv
      INNER JOIN book b
        ON b.id = bv.book_id
       AND b."isActive" = true
      WHERE bv."isActive" = true
        AND bv.id = ANY($1::int[])
      `,
      [variantIds],
    ));

    const foundIds = new Set(rows.map((row) => Number(row.id)));
    const missingIds = variantIds.filter((id) => !foundIds.has(id));
    if (missingIds.length > 0) {
      throw new BadRequestException(
        `Quyidagi bookVariant topilmadi yoki faol emas: ${missingIds.join(', ')}`,
      );
    }
  }

  private async findCollection(id: number): Promise<BookCollection> {
    const entity = await this.collectionRepo.findOne({
      where: { id },
    });
    if (!entity) {
      throw new NotFoundException(`Collection "${id}" topilmadi`);
    }
    return entity;
  }

  private async syncItems(collectionId: number, variantIds: number[]): Promise<void> {
    const normalizedIds = this.normalizeIds(variantIds);
    const existing = await this.itemRepo.find({
      where: { collectionId, isActive: true },
      order: { sortOrder: 'ASC', id: 'ASC' },
    });

    const existingMap = new Map(existing.map((item) => [item.bookVariantId, item]));
    const incomingSet = new Set(normalizedIds);

    const toDeactivate = existing.filter((item) => !incomingSet.has(item.bookVariantId));
    if (toDeactivate.length > 0) {
      for (const item of toDeactivate) {
        item.isActive = false;
        item.deletedAt = new Date();
      }
      await this.itemRepo.save(toDeactivate);
    }

    const toInsert: BookCollectionItem[] = [];
    const toUpdateOrder: BookCollectionItem[] = [];

    normalizedIds.forEach((bookVariantId, index) => {
      const sortOrder = index + 1;
      const found = existingMap.get(bookVariantId);
      if (!found) {
        toInsert.push(
          this.itemRepo.create({
            collectionId,
            bookVariantId,
            sortOrder,
          }),
        );
      } else if (found.sortOrder !== sortOrder) {
        found.sortOrder = sortOrder;
        toUpdateOrder.push(found);
      }
    });

    if (toInsert.length > 0) await this.itemRepo.save(toInsert);
    if (toUpdateOrder.length > 0) await this.itemRepo.save(toUpdateOrder);
  }

  async create(dto: CreateBookCollectionDto): Promise<BookCollection> {
    const name = dto.name.trim();
    const itemType = dto.itemType ?? 'book';
    const startsAt = dto.startsAt ? new Date(dto.startsAt) : undefined;
    const endsAt = dto.endsAt ? new Date(dto.endsAt) : undefined;
    this.ensureDateRange(startsAt, endsAt);

    const providedSlug = dto.slug?.trim();
    if (providedSlug) {
      const exists = await this.collectionRepo.findOne({
        where: { slug: providedSlug },
      });
      if (exists) {
        throw new ConflictException(`Slug "${providedSlug}" allaqachon mavjud`);
      }
    }

    const baseSlug = providedSlug || buildBookSlug(name) || 'collection';
    const slug = providedSlug || (await this.uniqueSlug(baseSlug));

    const variantIds = this.normalizeIds(dto.bookVariantIds ?? []);
    await this.assertVariantsExistAndMatchItemType(variantIds, itemType);

    const entity = await this.collectionRepo.save(
      this.collectionRepo.create({
        name,
        slug,
        description: dto.description?.trim() || undefined,
        imageUrl: dto.imageUrl?.trim() || undefined,
        itemType,
        startsAt,
        endsAt,
        sortOrder: dto.sortOrder ?? 0,
      }),
    );

    if (variantIds.length > 0) {
      await this.syncItems(entity.id, variantIds);
    }

    return entity;
  }

  async findAll(query: BookCollectionQueryDto): Promise<BookCollection[]> {
    const qb = this.collectionRepo
      .createQueryBuilder('c');

    if (query.itemType) {
      qb.andWhere('c.item_type = :itemType', { itemType: query.itemType });
    }

    if (query.activeNow) {
      qb.andWhere('(c.starts_at IS NULL OR c.starts_at <= NOW())');
      qb.andWhere('(c.ends_at IS NULL OR c.ends_at >= NOW())');
    }

    qb.orderBy('c.sort_order', 'ASC')
      .addOrderBy('c.createdAt', 'DESC');

    return qb.getMany();
  }

  async findOne(id: number): Promise<BookCollection> {
    return this.findCollection(id);
  }

  async getItems(collectionId: number): Promise<BookCollectionItem[]> {
    await this.findCollection(collectionId);
    return this.itemRepo.find({
      where: { collectionId, isActive: true },
      order: { sortOrder: 'ASC', id: 'ASC' },
    });
  }

  async update(id: number, dto: UpdateBookCollectionDto): Promise<BookCollection> {
    const entity = await this.findCollection(id);

    const nextItemType = dto.itemType ?? entity.itemType;
    const nextStartsAt =
      dto.startsAt !== undefined
        ? dto.startsAt
          ? new Date(dto.startsAt)
          : undefined
        : entity.startsAt;
    const nextEndsAt =
      dto.endsAt !== undefined
        ? dto.endsAt
          ? new Date(dto.endsAt)
          : undefined
        : entity.endsAt;

    this.ensureDateRange(nextStartsAt, nextEndsAt);

    if (dto.name !== undefined) {
      entity.name = dto.name.trim();
    }

    if (dto.slug !== undefined) {
      const nextSlug = dto.slug.trim();
      if (!nextSlug) {
        const base = buildBookSlug(entity.name) || 'collection';
        entity.slug = await this.uniqueSlug(base, id);
      } else if (nextSlug !== entity.slug) {
        const exists = await this.collectionRepo.findOne({
          where: { slug: nextSlug },
        });
        if (exists && exists.id !== id) {
          throw new ConflictException(`Slug "${nextSlug}" allaqachon mavjud`);
        }
        entity.slug = nextSlug;
      }
    } else if (dto.name !== undefined) {
      const base = buildBookSlug(entity.name) || 'collection';
      entity.slug = await this.uniqueSlug(base, id);
    }

    if (dto.description !== undefined) {
      entity.description = dto.description?.trim() || undefined;
    }
    if (dto.imageUrl !== undefined) {
      entity.imageUrl = dto.imageUrl?.trim() || undefined;
    }
    if (dto.itemType !== undefined) {
      entity.itemType = dto.itemType;
    }
    if (dto.startsAt !== undefined) {
      entity.startsAt = dto.startsAt ? new Date(dto.startsAt) : undefined;
    }
    if (dto.endsAt !== undefined) {
      entity.endsAt = dto.endsAt ? new Date(dto.endsAt) : undefined;
    }
    if (dto.sortOrder !== undefined) {
      entity.sortOrder = dto.sortOrder;
    }
    const nextVariantIds =
      dto.bookVariantIds !== undefined
        ? this.normalizeIds(dto.bookVariantIds)
        : null;

    if (nextVariantIds !== null) {
      await this.assertVariantsExistAndMatchItemType(nextVariantIds, nextItemType);
    }

    const saved = await this.collectionRepo.save(entity);
    if (nextVariantIds !== null) {
      await this.syncItems(id, nextVariantIds);
    } else if (dto.itemType !== undefined) {
      const existingActiveItems = await this.itemRepo.find({
        where: { collectionId: id, isActive: true },
      });
      if (existingActiveItems.length > 0) {
        await this.assertVariantsExistAndMatchItemType(
          existingActiveItems.map((item) => item.bookVariantId),
          nextItemType,
        );
      }
    }

    return saved;
  }

  async setItems(collectionId: number, variantIds: number[]): Promise<void> {
    const entity = await this.findCollection(collectionId);
    const normalizedIds = this.normalizeIds(variantIds);
    await this.assertVariantsExistAndMatchItemType(normalizedIds, entity.itemType);
    await this.syncItems(collectionId, normalizedIds);
  }

  async addItem(collectionId: number, bookVariantId: number): Promise<void> {
    const entity = await this.findCollection(collectionId);
    await this.assertVariantsExistAndMatchItemType([bookVariantId], entity.itemType);

    const exists = await this.itemRepo.findOne({
      where: { collectionId, bookVariantId, isActive: true },
    });
    if (exists) return;

    const [lastItem] = await this.itemRepo.find({
      where: { collectionId, isActive: true },
      order: { sortOrder: 'DESC', id: 'DESC' },
      take: 1,
    });
    await this.itemRepo.save(
      this.itemRepo.create({
        collectionId,
        bookVariantId,
        sortOrder: (lastItem?.sortOrder ?? 0) + 1,
      }),
    );
  }

  async removeItem(collectionId: number, bookVariantId: number): Promise<void> {
    await this.findCollection(collectionId);
    const item = await this.itemRepo.findOne({
      where: { collectionId, bookVariantId, isActive: true },
    });
    if (!item) return;
    item.isActive = false;
    item.deletedAt = new Date();
    await this.itemRepo.save(item);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findCollection(id);
    entity.isActive = false;
    entity.deletedAt = new Date();
    await this.collectionRepo.save(entity);

    const activeItems = await this.itemRepo.find({
      where: { collectionId: id, isActive: true },
    });
    if (activeItems.length > 0) {
      for (const item of activeItems) {
        item.isActive = false;
        item.deletedAt = new Date();
      }
      await this.itemRepo.save(activeItems);
    }
  }

  async hardDelete(id: number): Promise<void> {
    await this.findCollection(id);
    await this.collectionRepo.delete({ id });
  }

  async uploadImage(
    collectionName: string,
    file: Express.Multer.File,
  ): Promise<string> {
    const normalizedName = collectionName.trim();
    if (!normalizedName) {
      throw new BadRequestException('Kolleksiya nomi yuborilmagan');
    }
    if (!file) {
      throw new BadRequestException('Rasm fayli yuborilmagan');
    }

    const safeSlug = this.buildCollectionSlug(normalizedName) || 'collection';
    const uploadsRoot = resolveUploadsRoot();
    const relativeDir = join('collections', safeSlug);
    const absoluteDir = join(uploadsRoot, relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const extension = this.resolveImageExtension(file);
    const randomPart = randomBytes(4).toString('hex');
    const fileName = `collection-${Date.now()}-${randomPart}${extension}`;
    const absoluteFilePath = join(absoluteDir, fileName);
    await writeFile(absoluteFilePath, file.buffer);

    return `/${join('uploads', relativeDir, fileName).replace(/\\/g, '/')}`;
  }

  async resolveVariantPresence(
    variantIds: number[],
  ): Promise<Map<number, BookVariant>> {
    const normalizedIds = this.normalizeIds(variantIds);
    if (normalizedIds.length === 0) return new Map();
    const rows = await this.variantRepo.find({
      where: { id: In(normalizedIds), isActive: true },
      select: {
        id: true,
        code: true,
      },
    });
    return new Map(rows.map((row) => [row.id, row]));
  }

  private buildCollectionSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private resolveImageExtension(file: Express.Multer.File): string {
    const mime = String(file.mimetype || '').toLowerCase();
    if (mime === 'image/jpeg' || mime === 'image/jpg') return '.jpg';
    if (mime === 'image/png') return '.png';
    if (mime === 'image/webp') return '.webp';
    if (mime === 'image/gif') return '.gif';
    if (mime === 'image/svg+xml') return '.svg';
    const fromName = extname(file.originalname || '').toLowerCase();
    return fromName || '.jpg';
  }
}
