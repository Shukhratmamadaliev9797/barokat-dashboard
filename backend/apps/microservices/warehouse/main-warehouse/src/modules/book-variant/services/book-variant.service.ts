import { Injectable } from '@nestjs/common';
import { BookVariantSearchQueryDto } from '../dto/book-variant-search-query.dto';
import { BookVariantSearchResponseDto } from '../dto/book-variant-search-response.dto';
import { CreateBookVariantDto } from '../dto/create-book-variant.dto';
import { UpdateBookVariantDto } from '../dto/update-book-variant.dto';
import { BookVariant } from '../entities/book-variant.entity';
import { BookVariantImageService } from './book-variant/book-variant-image.service';
import { BookVariantQueryService } from './book-variant/book-variant-query.service';
import { BookVariantWriteService } from './book-variant/book-variant-write.service';

@Injectable()
export class BookVariantService {
  constructor(
    private readonly queryService: BookVariantQueryService,
    private readonly writeService: BookVariantWriteService,
    private readonly imageService: BookVariantImageService,
  ) {}

  findAll(): Promise<BookVariant[]> {
    return this.queryService.findAll();
  }

  search(
    query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return this.queryService.search(query);
  }

  searchForIncoming(
    query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return this.queryService.searchForIncoming(query);
  }

  findOne(id: number): Promise<BookVariant | null> {
    return this.queryService.findOne(id);
  }

  create(dto: CreateBookVariantDto): Promise<BookVariant> {
    return this.writeService.create(dto);
  }

  update(id: number, dto: UpdateBookVariantDto): Promise<BookVariant> {
    return this.writeService.update(id, dto);
  }

  remove(id: number): Promise<void> {
    return this.writeService.remove(id);
  }

  restore(id: number): Promise<void> {
    return this.writeService.restore(id);
  }

  uploadImages(
    bookId: number,
    files: Express.Multer.File[],
  ): Promise<string[]> {
    return this.imageService.uploadImages(bookId, files);
  }
}
