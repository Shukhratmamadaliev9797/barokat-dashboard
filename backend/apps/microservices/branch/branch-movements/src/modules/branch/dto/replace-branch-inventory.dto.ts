import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { CreateBranchInventoryLineDto } from './create-branch.dto';

export class ReplaceBranchInventoryDto {
  @ApiProperty({ type: () => CreateBranchInventoryLineDto, isArray: true })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBranchInventoryLineDto)
  lines: CreateBranchInventoryLineDto[];
}
