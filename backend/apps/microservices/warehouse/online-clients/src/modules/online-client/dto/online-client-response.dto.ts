import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ONLINE_CLIENT_PRICE_TYPES } from '../entities/online-client.entity';

export class OnlineClientResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '+998941711438' })
  telephone: string;

  @ApiPropertyOptional({ example: '1234', nullable: true })
  verificationCode?: string | null;

  @ApiProperty({ example: 'Karimova Nodira' })
  customerName: string;

  @ApiProperty({ enum: ONLINE_CLIENT_PRICE_TYPES, example: 'chakana' })
  priceType: (typeof ONLINE_CLIENT_PRICE_TYPES)[number];

  @ApiPropertyOptional({ example: 'Yakkasaroy tumani', nullable: true })
  district?: string | null;

  @ApiPropertyOptional({ example: 'Toshkent shahri', nullable: true })
  region?: string | null;

  @ApiPropertyOptional({ example: 'google-token-value', nullable: true })
  googleToken?: string | null;

  @ApiPropertyOptional({ example: 'user@gmail.com', nullable: true })
  email?: string | null;

  @ApiPropertyOptional({ example: 'google-user-id-or-email', nullable: true })
  google?: string | null;

  @ApiProperty({ example: false })
  storeUser: boolean;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiPropertyOptional({ example: '2026-03-07T09:00:00.000Z', nullable: true })
  registeredAt?: Date | null;

  @ApiProperty({ example: '2026-03-07T09:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-07T09:00:00.000Z' })
  updatedAt: Date;
}
