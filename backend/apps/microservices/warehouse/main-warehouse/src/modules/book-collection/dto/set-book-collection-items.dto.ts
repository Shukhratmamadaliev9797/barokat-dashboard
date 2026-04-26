import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsInt } from 'class-validator';

export class SetBookCollectionItemsDto {
  @ApiProperty({
    type: [Number],
    description: 'Collection itemlarini to`liq yangilash uchun variant IDlar',
    example: [101, 105, 120],
  })
  @Type(() => Number)
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  bookVariantIds: number[];
}

