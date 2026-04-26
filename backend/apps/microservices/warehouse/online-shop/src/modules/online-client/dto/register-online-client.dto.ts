import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ONLINE_CLIENT_PRICE_TYPES } from '../entities/online-client.entity';

export class RegisterOnlineClientDto {
  @ApiProperty({ example: '+998941711438' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  telephone: string;

  @ApiPropertyOptional({ example: 'Karimova Nodira', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  customerName?: string;

  @ApiPropertyOptional({ example: '1234', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  verificationCode?: string;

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
}
