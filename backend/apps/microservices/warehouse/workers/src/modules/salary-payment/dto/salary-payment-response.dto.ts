import { ApiProperty } from '@nestjs/swagger';

export class SalaryPaymentLineResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  employeeId: number;

  @ApiProperty()
  employeeName: string;

  @ApiProperty({ enum: ['som', 'dollar', 'otkazma'] })
  paymentType: 'som' | 'dollar' | 'otkazma';

  @ApiProperty()
  monthlySalary: number;

  @ApiProperty()
  amount: number;
}

export class SalaryPaymentResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  paymentDate: string;

  @ApiProperty({ required: false, nullable: true })
  paidByUser?: string | null;

  @ApiProperty({ type: SalaryPaymentLineResponseDto, isArray: true })
  lines: SalaryPaymentLineResponseDto[];

  @ApiProperty()
  createdAt: string;
}
