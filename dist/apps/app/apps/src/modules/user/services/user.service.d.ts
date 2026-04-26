import { Repository } from 'typeorm';
import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { User } from '@common/entities/user.entity';
import { PaginationResult } from '@common/utils/pagination.util';
import { UserBaseService, UserView } from './user-base.service';
import { UserCreateService } from './user-create.service';
import { UserFindAllService } from './user-find-all.service';
import { UserFindByUsernameService } from './user-find-by-username.service';
import { UserFindOneService } from './user-find-one.service';
import { UserDeleteService } from './user-delete.service';
import { UserUpdateService } from './user-update.service';
export declare class UserService extends UserBaseService {
    private readonly creator;
    private readonly lister;
    private readonly finderOne;
    private readonly finderByUsername;
    private readonly updater;
    private readonly remover;
    constructor(usersRepository: Repository<User>, creator: UserCreateService, lister: UserFindAllService, finderOne: UserFindOneService, finderByUsername: UserFindByUsernameService, updater: UserUpdateService, remover: UserDeleteService);
    create(dto: CreateUserDto): Promise<User>;
    findAll(query: PaginationQueryDto): Promise<PaginationResult<UserView>>;
    findByUsername(username: string): Promise<User | null>;
    findOne(id: number): Promise<User | null>;
    update(id: number, dto: UpdateUserDto): Promise<User>;
    remove(id: number): Promise<void>;
}
