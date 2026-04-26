import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

function toBoolean(value: unknown): boolean | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  const normalized = `${value}`.trim().toLowerCase();
  if (['1', 'true', 'yes', 'y', 'on'].includes(normalized)) return true;
  if (['0', 'false', 'no', 'n', 'off'].includes(normalized)) return false;
  return undefined;
}

export class ArchiveBranchQueryDto {
  @ApiPropertyOptional({
    example: false,
    description:
      'Agar true bo‘lsa, qoldiq/qarz ogohlantirishlari bo‘lsa ham arxivlashga ruxsat beradi.',
  })
  @IsOptional()
  @Transform(({ value }) => toBoolean(value))
  @IsBoolean()
  force?: boolean;

  @ApiPropertyOptional({
    example: 'Faoliyati yakunlandi',
    description: 'Arxivlash sababi (audit uchun saqlanadi).',
  })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : undefined,
  )
  @IsString()
  @MaxLength(1000)
  reason?: string;
}
