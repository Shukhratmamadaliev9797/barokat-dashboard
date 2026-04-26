import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookVariantBarcodeSupportService } from '../book-variant-barcode-support.service';
import { CreateBookVariantDto } from '../../dto/create-book-variant.dto';
import { UpdateBookVariantDto } from '../../dto/update-book-variant.dto';
import { BookCoverType, BookVariant } from '../../entities/book-variant.entity';
import { BookVariantImageService } from './book-variant-image.service';
import { BookVariantWriteValidatorService } from './book-variant-write-validator.service';

@Injectable()
export class BookVariantWriteService {
  constructor(
    @InjectRepository(BookVariant)
    private readonly repo: Repository<BookVariant>,
    private readonly barcodeSupport: BookVariantBarcodeSupportService,
    private readonly imageService: BookVariantImageService,
    private readonly validatorService: BookVariantWriteValidatorService,
  ) {}

  async create(dto: CreateBookVariantDto): Promise<BookVariant> {
    const itemType = await this.validatorService.validatePublisherRule(
      dto.bookId,
      dto.publisherId,
    );
    if (itemType === 'product' && dto.coverType !== undefined) {
      throw new BadRequestException(
        'Tovar varianti uchun coverType yuborilmaydi',
      );
    }

    const normalizedCoverType =
      itemType === 'book' ? (dto.coverType ?? 'yumshoq') : undefined;
    const code = String(await this.validatorService.generateNextGlobalSku());
    const skuExists = await this.repo.findOne({
      where: { code, isActive: true },
    });
    if (skuExists)
      throw new BadRequestException('Bunday Code allaqachon mavjud');

    await this.validatorService.assertComboAvailable(0, {
      itemType,
      bookId: dto.bookId,
      publisherId: dto.publisherId,
      coverType: normalizedCoverType,
      writtenLanguageId: dto.writtenLanguageId,
      contentLanguageId: dto.contentLanguageId,
    });

    const barcodeType = dto.barcodeType ?? 'book_barcode';
    let barcode = this.barcodeSupport.normalizeBarcode(dto.barcode);
    if (barcodeType === 'no_barcode') {
      barcode = barcode || (await this.barcodeSupport.generateAutoBarcode());
    }
    if (barcode) {
      await this.barcodeSupport.assertBarcodeAvailable(barcode);
    }

    return this.repo.save(
      this.repo.create({
        ...dto,
        coverType: normalizedCoverType,
        format: dto.format?.trim() || null,
        code,
        barcode,
        barcodeType,
        pageCount: dto.pageCount,
        isNewBook: dto.isNewBook ?? false,
        hideFromWebApp: dto.hideFromWebApp ?? false,
        isBestSeller: dto.isBestSeller ?? false,
        warningQuantity: dto.warningQuantity,
        imageUrls: this.imageService.normalizeImageUrls(dto.imageUrls),
      }),
    );
  }

  async update(id: number, dto: UpdateBookVariantDto): Promise<BookVariant> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Book variant topilmadi');

    const previousImageUrls = Array.isArray(item.imageUrls)
      ? [...item.imageUrls]
      : [];
    const nextBookId = dto.bookId ?? item.bookId;
    const nextPublisherId = dto.publisherId ?? item.publisherId;
    const nextItemType = await this.validatorService.validatePublisherRule(
      nextBookId,
      nextPublisherId,
    );
    if (nextItemType === 'product' && dto.coverType !== undefined) {
      throw new BadRequestException(
        'Tovar varianti uchun coverType yuborilmaydi',
      );
    }

    const nextCoverType =
      nextItemType === 'book'
        ? (dto.coverType ?? item.coverType ?? 'yumshoq')
        : undefined;
    await this.validatorService.assertEditableCode(id, dto.code);
    await this.validatorService.assertComboAvailable(id, {
      itemType: nextItemType,
      bookId: nextBookId,
      publisherId: nextPublisherId,
      coverType: nextCoverType,
      writtenLanguageId: dto.writtenLanguageId ?? item.writtenLanguageId,
      contentLanguageId: dto.contentLanguageId ?? item.contentLanguageId,
    });

    this.assignItemFields(item, dto, nextItemType, nextCoverType);
    if (item.barcodeType === 'no_barcode' && !item.barcode) {
      item.barcode = await this.barcodeSupport.generateAutoBarcode();
    }
    if (item.barcode) {
      await this.barcodeSupport.assertBarcodeAvailable(item.barcode, id);
    }

    const saved = await this.repo.save(item);
    if (dto.imageUrls !== undefined) {
      const nextImageUrls =
        this.imageService.normalizeImageUrls(saved.imageUrls) ?? [];
      await this.imageService.deleteRemovedUploadFiles(
        previousImageUrls,
        nextImageUrls,
      );
    }
    return saved;
  }

  async remove(id: number): Promise<void> {
    const item = await this.repo.findOne({
      where: { id, isActive: true, isVisibleInWarehouse: true },
    });
    if (!item) throw new NotFoundException('Book variant topilmadi');
    item.isVisibleInWarehouse = false;
    await this.repo.save(item);
  }

  async restore(id: number): Promise<void> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Book variant topilmadi');
    item.isVisibleInWarehouse = true;
    await this.repo.save(item);
  }

  private assignItemFields(
    item: BookVariant,
    dto: UpdateBookVariantDto,
    nextItemType: 'book' | 'product',
    nextCoverType?: BookCoverType,
  ): void {
    if (dto.code !== undefined) item.code = dto.code.trim();
    item.bookId = dto.bookId ?? item.bookId;
    item.authorId = dto.authorId ?? item.authorId;
    item.publisherId = dto.publisherId ?? item.publisherId;
    item.categoryId = dto.categoryId ?? item.categoryId;
    item.subCategoryId = dto.subCategoryId ?? item.subCategoryId;
    item.coverType =
      nextItemType === 'book' ? (nextCoverType ?? 'yumshoq') : null;
    if (dto.format !== undefined) item.format = dto.format.trim() || null;
    item.writtenLanguageId = dto.writtenLanguageId ?? item.writtenLanguageId;
    item.contentLanguageId = dto.contentLanguageId ?? item.contentLanguageId;
    if (dto.barcode !== undefined)
      item.barcode = this.barcodeSupport.normalizeBarcode(dto.barcode);
    if (dto.barcodeType !== undefined) item.barcodeType = dto.barcodeType;
    if (dto.pageCount !== undefined) item.pageCount = dto.pageCount;
    if (dto.isNewBook !== undefined) item.isNewBook = dto.isNewBook;
    if (dto.hideFromWebApp !== undefined)
      item.hideFromWebApp = dto.hideFromWebApp;
    if (dto.isBestSeller !== undefined) item.isBestSeller = dto.isBestSeller;
    if (dto.warningQuantity !== undefined)
      item.warningQuantity = dto.warningQuantity;
    if (dto.imageUrls !== undefined) {
      item.imageUrls = this.imageService.normalizeImageUrls(dto.imageUrls);
    }
  }
}
