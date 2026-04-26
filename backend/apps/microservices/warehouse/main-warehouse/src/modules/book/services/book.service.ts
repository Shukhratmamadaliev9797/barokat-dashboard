import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../entities/book.entity';
import { CreateBookDto } from '../dto/create-book.dto';
import { UpdateBookDto } from '../dto/update-book.dto';
import { buildBookSlug } from '../helpers/book-slug.helper';
import { type BookItemType } from '../entities/book.entity';
import { normalizeBookTitleForIdentity } from '../helpers/book-title-normalize.helper';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly repo: Repository<Book>,
  ) {}

  async findAll(): Promise<Book[]> {
    return this.repo.find({
      where: { isActive: true, isVisibleInWarehouse: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Book | null> {
    return this.repo.findOne({ where: { id, isActive: true } });
  }

  private async uniqueSlug(baseSlug: string, ignoreId?: number): Promise<string> {
    let slug = baseSlug;
    let suffix = 2;

    while (true) {
      const exists = await this.repo.findOne({ where: { slug, isActive: true } });
      if (!exists || exists.id === ignoreId) return slug;
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }
  }

  async create(dto: CreateBookDto): Promise<Book> {
    const title = dto.title.trim();
    const itemType = dto.itemType ?? 'book';
    this.validateBookPayload(itemType, dto);
    const normalizedTitle = normalizeBookTitleForIdentity(title);
    if (!normalizedTitle) {
      throw new BadRequestException('Kitob nomi noto`g`ri');
    }

    const existingByNormalizedTitle = await this.repo.findOne({
      where: { itemType, normalizedTitle, isActive: true },
    });
    if (existingByNormalizedTitle) {
      // If a catalog card with the same normalized title already exists,
      // reuse it instead of failing create flow. This allows adding new variants
      // under the same book title without duplicate-title error.
      if (!existingByNormalizedTitle.isVisibleInWarehouse) {
        existingByNormalizedTitle.isVisibleInWarehouse = true;
        await this.repo.save(existingByNormalizedTitle);
      }
      return existingByNormalizedTitle;
    }

    const baseSlug = (dto.slug?.trim() || buildBookSlug(title)) || 'book';
    const slug = await this.uniqueSlug(baseSlug);
    const exists = await this.repo.findOne({ where: { slug, isActive: true } });
    if (exists) throw new BadRequestException('Bunday slug bilan kitob allaqachon mavjud');

    return this.repo.save(
      this.repo.create({
        title,
        normalizedTitle,
        slug,
        description: dto.description?.trim() || undefined,
        itemType,
        marking: itemType === 'product' ? dto.marking?.trim() || undefined : undefined,
        unit: itemType === 'product' ? dto.unit : 'dona',
        productName:
          itemType === 'product' ? dto.productName?.trim() || undefined : undefined,
      }),
    );
  }

  async update(id: number, dto: UpdateBookDto): Promise<Book> {
    const book = await this.repo.findOne({ where: { id, isActive: true } });
    if (!book) throw new NotFoundException('Kitob topilmadi');

    const nextItemType = dto.itemType ?? book.itemType;
    this.validateBookPayload(nextItemType, dto);
    const nextTitleRaw = dto.title !== undefined ? dto.title.trim() : book.title;
    const nextNormalizedTitle = normalizeBookTitleForIdentity(nextTitleRaw);
    if (!nextNormalizedTitle) {
      throw new BadRequestException('Kitob nomi noto`g`ri');
    }

    const existingByNormalizedTitle = await this.repo.findOne({
      where: { itemType: nextItemType, normalizedTitle: nextNormalizedTitle, isActive: true },
    });
    if (existingByNormalizedTitle && existingByNormalizedTitle.id !== id) {
      throw new BadRequestException('Bunday nomdagi kitob allaqachon mavjud');
    }

    if (dto.title !== undefined) {
      book.title = nextTitleRaw;
    }
    book.normalizedTitle = nextNormalizedTitle;

    if (dto.slug !== undefined) {
      const base = dto.slug.trim() || buildBookSlug(book.title);
      book.slug = await this.uniqueSlug(base || 'book', id);
    } else if (dto.title !== undefined) {
      const base = buildBookSlug(book.title) || 'book';
      book.slug = await this.uniqueSlug(base, id);
    }

    if (dto.description !== undefined) book.description = dto.description?.trim() || undefined;
    if (dto.itemType !== undefined) book.itemType = dto.itemType;

    if (nextItemType === 'book') {
      // Keep book payload normalized when switching from product -> book.
      book.marking = undefined;
      book.unit = 'dona';
      book.productName = undefined;
    } else {
      if (dto.marking !== undefined) book.marking = dto.marking?.trim() || undefined;
      if (dto.unit !== undefined) book.unit = dto.unit;
      if (dto.productName !== undefined) {
        book.productName = dto.productName?.trim() || undefined;
      }
    }

    return this.repo.save(book);
  }

  async remove(id: number): Promise<void> {
    const book = await this.repo.findOne({
      where: { id, isActive: true, isVisibleInWarehouse: true },
    });
    if (!book) throw new NotFoundException('Kitob topilmadi');
    // Warehouse delete now archives only warehouse visibility.
    // Shared catalog record stays active for branch-side history/inventory links.
    book.isVisibleInWarehouse = false;
    await this.repo.save(book);
    await this.repo.manager.query(
      `UPDATE book_variant
       SET is_visible_in_warehouse = false,
           "updatedAt" = NOW()
       WHERE book_id = $1
         AND "isActive" = true
         AND is_visible_in_warehouse = true`,
      [book.id],
    );
  }

  private validateBookPayload(
    itemType: BookItemType,
    dto: Pick<CreateBookDto, 'marking' | 'unit' | 'productName'>,
  ): void {
    if (itemType === 'product') {
      if (!dto.unit) {
        throw new BadRequestException('Mahsulot uchun unit majburiy');
      }
      if (!dto.productName?.trim()) {
        throw new BadRequestException('Mahsulot uchun productName majburiy');
      }
      return;
    }

    if (dto.unit !== undefined || dto.marking !== undefined || dto.productName !== undefined) {
      throw new BadRequestException(
        'Kitob (itemType=book) uchun unit/marking/productName maydonlari yuborilmaydi',
      );
    }
  }
}
