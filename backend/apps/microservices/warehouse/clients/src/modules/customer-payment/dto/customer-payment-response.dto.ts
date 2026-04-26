import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CustomerPaymentResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  clientId: number;

  @ApiPropertyOptional()
  clientName?: string;

  @ApiProperty()
  warehouseName: string;

  @ApiProperty()
  paymentType: string;

  @ApiProperty()
  paymentDate: Date;

  @ApiPropertyOptional()
  exchangeRate?: string;

  @ApiProperty()
  customerAmount: string;

  @ApiProperty()
  cashAmount: string;

  @ApiProperty({ enum: ['confirmed', 'cancelled'] })
  status: string;

  @ApiPropertyOptional()
  notes?: string;

  @ApiPropertyOptional()
  createdByUser?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export class CustomerPaymentListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  clientId: number;

  @ApiPropertyOptional()
  clientName?: string;

  @ApiPropertyOptional()
  clientPhone?: string;

  @ApiProperty()
  paymentType: string;

  @ApiProperty()
  paymentDate: Date;

  @ApiProperty()
  customerAmount: string;

  @ApiProperty()
  status: string;

  @ApiPropertyOptional()
  createdByUser?: string;

  @ApiProperty()
  createdAt: Date;
}

export class CustomerPaymentListResponseDto {
  @ApiProperty({ type: [CustomerPaymentListItemDto] })
  data: CustomerPaymentListItemDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
