import { UserResponseDto } from '@app/modules/user/dto/user-response.dto';
import { TokenResponseDto } from './token-response.dto';
export declare class AuthResponseDto {
    user: UserResponseDto;
    auth: TokenResponseDto;
}
