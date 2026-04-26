import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class UpsertOnlineSavedCardDto {
  @ApiProperty({ example: '8600123412341234' })
  @IsString()
  @MaxLength(32)
  cardNumber: string;

  @ApiProperty({ example: 'ABDULLAYEV ALI' })
  @IsString()
  @MaxLength(120)
  cardholderName: string;

  @ApiProperty({ example: '12/29' })
  @IsString()
  @Matches(/^(0[1-9]|1[0-2])\/[0-9]{2}$/)
  expiry: string;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}

export class OnlineSavedCardResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 77 })
  clientId: number;

  @ApiProperty({ example: '**** **** **** 1234' })
  maskedCardNumber: string;

  @ApiProperty({ example: '1234' })
  last4: string;

  @ApiProperty({ example: 'ABDULLAYEV ALI' })
  cardholderName: string;

  @ApiProperty({ example: '12/29' })
  expiry: string;

  @ApiProperty({ example: true })
  isDefault: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
