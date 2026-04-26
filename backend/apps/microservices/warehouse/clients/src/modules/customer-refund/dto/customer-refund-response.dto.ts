import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CustomerRefundResponseDto {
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
  refundDate: Date;

  @ApiPropertyOptional()
  dueDate?: string;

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

export class CustomerRefundListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  clientId: number;

  @ApiPropertyOptional()
  clientName?: string;

  @ApiProperty()
  paymentType: string;

  @ApiProperty()
  refundDate: Date;

  @ApiProperty()
  customerAmount: string;

  @ApiProperty()
  status: string;

  @ApiProperty()
  createdAt: Date;
}

export class CustomerRefundListResponseDto {
  @ApiProperty({ type: [CustomerRefundListItemDto] })
  data: CustomerRefundListItemDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
