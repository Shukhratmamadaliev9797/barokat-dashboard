import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class ConfirmInventoryDocumentDto {
  @ApiPropertyOptional({
    default: false,
    description:
      "Agar true bo'lsa, server qayta hisoblangan tizim qoldig'i bilan tasdiqlaydi",
  })
  @IsOptional()
  @IsBoolean()
  force?: boolean = false;
}
