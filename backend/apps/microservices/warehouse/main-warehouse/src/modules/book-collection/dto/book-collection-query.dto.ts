import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional } from 'class-validator';
import { BOOK_ITEM_TYPES, type BookItemType } from '../../book/entities/book.entity';

export class BookCollectionQueryDto {
  @ApiPropertyOptional({ enum: BOOK_ITEM_TYPES })
  @IsOptional()
  @IsIn(BOOK_ITEM_TYPES)
  itemType?: BookItemType;

  @ApiPropertyOptional({
    description: 'Faqat hozir faol (startsAt/endsAt oralig`ida) collectionlar',
    default: false,
  })
  @Transform(({ value }) => value === 'true' || value === true)
  @IsOptional()
  @IsBoolean()
  activeNow?: boolean;
}

