import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import * as paginationUtil from '@common/utils/pagination.util';
import { AuthService } from '@app/modules/auth/services/auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserService } from './services/user.service';
export declare class UserController {
    private readonly usersService;
    private readonly authService;
    constructor(usersService: UserService, authService: AuthService);
    create(dto: CreateUserDto): Promise<{
        user: UserResponseDto;
        auth: {
            access_token: string;
            refresh_token: string;
        };
    }>;
    findAll(query: PaginationQueryDto): Promise<paginationUtil.PaginationResult<UserResponseDto>>;
    findOne(id: number): Promise<UserResponseDto | null>;
    update(id: number, updateData: UpdateUserDto): Promise<UserResponseDto>;
    remove(id: number): Promise<void>;
}
