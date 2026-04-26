import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AuthorResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Abdulla Qodiriy' })
  name: string;

  @ApiPropertyOptional({ example: 'https://cdn.example.com/authors/qodiriy.jpg' })
  imageUrl?: string | null;

  @ApiProperty({ example: false })
  isTop: boolean;

  @ApiPropertyOptional({ example: 'O`zbek adabiyotining mashhur yozuvchisi' })
  description?: string | null;

  @ApiProperty({ example: '2026-02-20T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-20T12:00:00.000Z' })
  updatedAt: Date;
}
