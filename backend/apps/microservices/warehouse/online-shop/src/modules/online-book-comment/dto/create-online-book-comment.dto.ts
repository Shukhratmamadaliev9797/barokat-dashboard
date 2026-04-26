import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateOnlineBookCommentDto {
  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  clientId: number;

  @ApiProperty({ example: 19 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookId: number;

  @ApiPropertyOptional({ example: 42, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookVariantId?: number;

  @ApiPropertyOptional({ example: 5, minimum: 1, maximum: 5 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number;

  @ApiProperty({ example: 'Juda yaxshi kitob ekan.' })
  @IsString()
  @MaxLength(2000)
  comment: string;
}
