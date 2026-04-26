import { ApiProperty } from '@nestjs/swagger';

export class LanguageResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'LANG-001' })
  languageDocument: string;

  @ApiProperty({ example: 'O`zbekcha' })
  name: string;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  updatedAt: Date;
}
