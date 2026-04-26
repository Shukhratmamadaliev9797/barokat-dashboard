import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsPositive } from 'class-validator';
import { CreateSupplierPaymentDto } from './create-supplier-payment.dto';

export class UpdateSupplierPaymentDto extends CreateSupplierPaymentDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  supplierId: number;
}
