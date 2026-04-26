import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
import { Repository } from 'typeorm';
import { RolesService } from '../../access-control/services/roles.service';
export declare class UserCreateService extends UserBaseService {
    private readonly rolesService;
    constructor(usersRepository: Repository<User>, rolesService: RolesService);
    create(dto: CreateUserDto): Promise<User>;
    private resolveRoles;
}
