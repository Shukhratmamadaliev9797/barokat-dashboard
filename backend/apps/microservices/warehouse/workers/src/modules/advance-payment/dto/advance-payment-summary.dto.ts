import { ApiProperty } from '@nestjs/swagger';

export class AdvancePaymentSummaryDto {
  @ApiProperty({ example: 11 })
  employeeId: number;

  @ApiProperty({ example: 3200000 })
  monthlySalary: number;

  @ApiProperty({ example: 500000 })
  advancePaid: number;

  @ApiProperty({ example: 1500000 })
  salaryPaid: number;

  @ApiProperty({ example: 2000000 })
  remainingSalary: number;
}
