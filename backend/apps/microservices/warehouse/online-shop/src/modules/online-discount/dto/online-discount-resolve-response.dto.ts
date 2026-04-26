import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OnlineDiscountResponseDto } from './online-discount-response.dto';

export class OnlineDiscountResolveResponseDto {
  @ApiPropertyOptional({ type: OnlineDiscountResponseDto, nullable: true })
  discount?: OnlineDiscountResponseDto | null;

  @ApiPropertyOptional({ example: 120000, nullable: true })
  originalPrice?: number | null;

  @ApiPropertyOptional({ example: 96000, nullable: true })
  finalPrice?: number | null;

  @ApiPropertyOptional({ example: 24000, nullable: true })
  discountAmount?: number | null;

  @ApiPropertyOptional({ example: 20, nullable: true })
  discountPercent?: number | null;
}
