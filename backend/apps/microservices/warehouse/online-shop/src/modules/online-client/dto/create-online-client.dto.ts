import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ONLINE_CLIENT_PRICE_TYPES } from '../entities/online-client.entity';

export class CreateOnlineClientDto {
  @ApiProperty({ example: '+998941711438' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  telephone: string;

  @ApiPropertyOptional({ example: '1234', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  verificationCode?: string;

  @ApiProperty({ example: 'Karimova Nodira' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  customerName: string;

  @ApiPropertyOptional({ enum: ONLINE_CLIENT_PRICE_TYPES, example: 'chakana' })
  @IsOptional()
  @IsIn(ONLINE_CLIENT_PRICE_TYPES)
  priceType?: (typeof ONLINE_CLIENT_PRICE_TYPES)[number];

  @ApiPropertyOptional({ example: 'Yakkasaroy tumani', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  district?: string;

  @ApiPropertyOptional({ example: 'Toshkent shahri', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  region?: string;

  @ApiPropertyOptional({ example: 'google-token-value', nullable: true })
  @IsOptional()
  @IsString()
  googleToken?: string;

  @ApiPropertyOptional({ example: 'user@gmail.com', nullable: true })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional({ example: 'google-user-id-or-email', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  google?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  storeUser?: boolean;

  @ApiPropertyOptional({
    example: false,
    description: 'true bo`lsa foydalanuvchi nofaol yaratiladi',
  })
  @IsOptional()
  @IsBoolean()
  inactive?: boolean;

  @ApiPropertyOptional({ example: '2026-03-07T09:00:00.000Z', nullable: true })
  @IsOptional()
  @IsDateString()
  registeredAt?: string;
}
