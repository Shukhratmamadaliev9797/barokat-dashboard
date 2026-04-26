import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from '@contracts/index';
import { TokenResponseDto } from './token-response.dto';

export class AuthResponseDto {
  @ApiProperty({ type: UserResponseDto })
  user: UserResponseDto;

  @ApiProperty({ type: TokenResponseDto })
  auth: TokenResponseDto;
}
