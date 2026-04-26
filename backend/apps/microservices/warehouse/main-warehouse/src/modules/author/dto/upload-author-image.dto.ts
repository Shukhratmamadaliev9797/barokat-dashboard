import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UploadAuthorImageDto {
  @ApiProperty({ example: 'Abdulla Qodiriy' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  authorName: string;
}
