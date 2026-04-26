import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class SendOnlineClientCodeDto {
  @ApiPropertyOptional({ example: '+998941711438' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  telephone?: string;

  @ApiPropertyOptional({ example: 'user@gmail.com' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional({ example: 'google-user-id-or-email' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  google?: string;
}
