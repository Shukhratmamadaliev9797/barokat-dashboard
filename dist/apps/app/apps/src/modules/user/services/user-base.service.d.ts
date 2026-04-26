import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import { PaginationResult } from '@common/utils/pagination.util';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { Permission } from '@access-control/entities/permission.entity';
import { Role } from '@access-control/entities/role.entity';
export type UserView = {
    id: number;
    username: string;
    roles: Role[];
    permissions: Permission[];
    createdAt: Date;
    updatedAt: Date;
};
export declare class UserBaseService {
    protected readonly usersRepository: Repository<User>;
    constructor(usersRepository: Repository<User>);
    protected toView(u: User): UserView;
    protected collectPermissions(roles?: Role[]): Permission[];
    protected getActiveUserOrThrow(id: number): Promise<User>;
    protected ensureUsernameUnique(username: string, excludeUserId?: number): Promise<void>;
    protected hashPassword(plain: string): Promise<string>;
    protected listActive(query: PaginationQueryDto): Promise<PaginationResult<UserView>>;
}
