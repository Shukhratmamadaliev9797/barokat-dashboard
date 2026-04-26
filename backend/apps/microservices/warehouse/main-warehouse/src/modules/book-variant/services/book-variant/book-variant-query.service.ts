import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookVariantSearchQueryDto } from '../../dto/book-variant-search-query.dto';
import { BookVariantSearchResponseDto } from '../../dto/book-variant-search-response.dto';
import { BookVariant } from '../../entities/book-variant.entity';
import { searchBookVariants } from '../../helpers/book-variant-search.helper';

@Injectable()
export class BookVariantQueryService {
  constructor(
    @InjectRepository(BookVariant)
    private readonly repo: Repository<BookVariant>,
  ) {}

  findAll(): Promise<BookVariant[]> {
    return this.repo.find({
      where: { isActive: true, isVisibleInWarehouse: true },
      order: { createdAt: 'DESC' },
    });
  }

  search(
    query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return searchBookVariants({ repo: this.repo, query });
  }

  searchForIncoming(
    query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return searchBookVariants({
      repo: this.repo,
      query: { ...query, hasIncoming: false },
    });
  }

  findOne(id: number): Promise<BookVariant | null> {
    return this.repo.findOne({ where: { id } });
  }
}
