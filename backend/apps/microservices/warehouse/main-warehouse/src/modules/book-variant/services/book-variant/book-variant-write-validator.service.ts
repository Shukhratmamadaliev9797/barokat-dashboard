import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, IsNull, Repository } from 'typeorm';
import { Book } from '../../../book/entities/book.entity';
import { BookCoverType, BookVariant } from '../../entities/book-variant.entity';

@Injectable()
export class BookVariantWriteValidatorService {
  constructor(
    @InjectRepository(BookVariant)
    private readonly repo: Repository<BookVariant>,
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,
  ) {}

  async validatePublisherRule(
    bookId: number,
    publisherId: number | undefined,
  ): Promise<'book' | 'product'> {
    const book = await this.bookRepo.findOne({
      where: { id: bookId, isActive: true },
      select: { id: true, itemType: true },
    });
    if (!book) {
      throw new BadRequestException('Book topilmadi yoki faol emas');
    }
    if (book.itemType === 'book' && !publisherId) {
      throw new BadRequestException(
        'Kitob varianti uchun publisherId majburiy',
      );
    }
    return book.itemType;
  }

  async assertEditableCode(id: number, code?: string): Promise<void> {
    if (code === undefined) return;
    const nextCode = code.trim();
    const parsedCode = Number(nextCode);
    if (!Number.isInteger(parsedCode) || parsedCode <= 0) {
      throw new BadRequestException('Code musbat butun son bolishi kerak');
    }
    const exists = await this.repo.findOne({
      where: { code: nextCode, isActive: true },
    });
    if (exists && exists.id !== id) {
      throw new BadRequestException('Bunday Code allaqachon mavjud');
    }
  }

  async assertComboAvailable(
    id: number,
    combo: Parameters<BookVariantWriteValidatorService['comboWhere']>[0],
  ): Promise<void> {
    const comboExists = await this.repo.findOne({
      where: this.comboWhere(combo),
    });
    if (comboExists && comboExists.id !== id) {
      throw new BadRequestException(
        'Book + publisher + cover + written/content language kombinatsiyasi band',
      );
    }
  }

  comboWhere(input: {
    itemType: 'book' | 'product';
    bookId: number;
    publisherId?: number;
    coverType?: BookCoverType;
    writtenLanguageId?: number;
    contentLanguageId?: number;
  }): FindOptionsWhere<BookVariant> {
    const where: FindOptionsWhere<BookVariant> = {
      isActive: true,
      bookId: input.bookId,
      publisherId: input.publisherId ?? IsNull(),
      writtenLanguageId: input.writtenLanguageId ?? IsNull(),
      contentLanguageId: input.contentLanguageId ?? IsNull(),
    };
    if (input.itemType === 'book')
      where.coverType = input.coverType ?? 'yumshoq';
    return where;
  }

  async generateNextGlobalSku(): Promise<number> {
    const rawResult: unknown = await this.repo.query(
      `SELECT COALESCE(MAX(bv.variant_number::bigint), 0) AS max_variant_number FROM book_variant bv`,
    );
    const firstRow = Array.isArray(rawResult)
      ? (rawResult[0] as { max_variant_number?: unknown })
      : undefined;
    const parsed = Number(firstRow?.max_variant_number ?? 0);
    return (Number.isFinite(parsed) ? parsed : 0) + 1;
  }
}
