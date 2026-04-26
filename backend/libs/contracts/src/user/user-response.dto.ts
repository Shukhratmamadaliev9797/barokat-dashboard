import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PermissionSummaryDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  method: string;

  @ApiProperty()
  path: string;
}

export class RoleSummaryDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty({ type: PermissionSummaryDto, isArray: true })
  permissions: PermissionSummaryDto[];
}

export class UserResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  username: string;

  @ApiPropertyOptional({ nullable: true })
  name?: string | null;

  @ApiPropertyOptional({ nullable: true })
  surname?: string | null;

  @ApiPropertyOptional({ nullable: true })
  phoneNumber?: string | null;

  @ApiPropertyOptional({ nullable: true })
  email?: string | null;

  @ApiPropertyOptional({ nullable: true })
  address?: string | null;

  @ApiPropertyOptional({ nullable: true })
  monthlySalary?: string | null;

  @ApiPropertyOptional({ nullable: true })
  arrivalTime?: string | null;

  @ApiPropertyOptional({ nullable: true })
  departureTime?: string | null;

  @ApiProperty({ enum: ['active', 'terminated'] })
  employmentStatus: 'active' | 'terminated';

  @ApiProperty({ type: RoleSummaryDto, nullable: true })
  role: RoleSummaryDto | null;

  @ApiProperty({ type: PermissionSummaryDto, isArray: true })
  permissions: PermissionSummaryDto[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
