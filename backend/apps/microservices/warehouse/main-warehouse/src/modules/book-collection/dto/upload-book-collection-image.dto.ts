import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UploadBookCollectionImageDto {
  @ApiProperty({ example: 'Hafta tovarlari', maxLength: 255 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  collectionName: string;
}
