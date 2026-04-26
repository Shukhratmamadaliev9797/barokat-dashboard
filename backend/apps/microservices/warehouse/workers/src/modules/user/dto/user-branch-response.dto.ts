import { ApiProperty } from '@nestjs/swagger';

export class UserBranchResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 12 })
  userId: number;

  @ApiProperty({ example: 3 })
  branchId: number;

  @ApiProperty({ example: true })
  isPrimary: boolean;
}
