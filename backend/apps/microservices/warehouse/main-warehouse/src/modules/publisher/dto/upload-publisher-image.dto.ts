import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UploadPublisherImageDto {
  @ApiProperty({ example: 'Hilol Nashr' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  publisherName: string;
}
