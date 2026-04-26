import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsPositive, Max } from 'class-validator';
import { CUSTOMER_PAYMENT_STATUSES } from '../entities/customer-payment.entity';

export class CustomerPaymentQueryDto {
  @ApiPropertyOptional({ default: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  page?: number = 1;

  @ApiPropertyOptional({ default: 20, maximum: 100 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Max(100)
  limit?: number = 20;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({ enum: CUSTOMER_PAYMENT_STATUSES })
  @IsOptional()
  @IsIn(CUSTOMER_PAYMENT_STATUSES)
  status?: (typeof CUSTOMER_PAYMENT_STATUSES)[number];
}
