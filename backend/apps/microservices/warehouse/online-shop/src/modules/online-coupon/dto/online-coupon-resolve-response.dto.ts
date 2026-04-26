import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OnlineCouponResponseDto } from './online-coupon-response.dto';

export class OnlineCouponResolveResponseDto {
  @ApiProperty({ example: true })
  valid: boolean;

  @ApiPropertyOptional({
    example: 'Kupon muddati tugagan',
    nullable: true,
  })
  reason?: string | null;

  @ApiPropertyOptional({
    type: () => OnlineCouponResponseDto,
    nullable: true,
  })
  coupon?: OnlineCouponResponseDto | null;

  @ApiProperty({ example: 250000 })
  subtotal: number;

  @ApiProperty({ example: 25000 })
  deliveryFee: number;

  @ApiProperty({ example: 275000 })
  totalBeforeCoupon: number;

  @ApiProperty({ example: 25000 })
  discountAmount: number;

  @ApiProperty({ example: 250000 })
  finalTotal: number;
}
