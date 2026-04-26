import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class RequestOnlineOrderPaymentDto {
  @ApiPropertyOptional({ example: 'click' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  paymentProvider?: string;
}

export class ConfirmOnlineOrderPaymentDto {
  @ApiPropertyOptional({ example: 'click' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  paymentProvider?: string;

  @ApiPropertyOptional({ example: 'TXN-123456' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  paymentReference?: string;
}

export class RejectOnlineOrderDto {
  @ApiPropertyOptional({ example: 'Mahsulot zaxirada yo`q' })
  @IsOptional()
  @IsString()
  reason?: string;
}

export class CancelOnlineOrderDto {
  @ApiPropertyOptional({ example: 'Mijoz bekor qildi' })
  @IsOptional()
  @IsString()
  reason?: string;
}

export class DeliverOnlineOrderDto {
  @ApiPropertyOptional({ example: 'Buyurtma mijozga topshirildi' })
  @IsOptional()
  @IsString()
  reason?: string;
}
