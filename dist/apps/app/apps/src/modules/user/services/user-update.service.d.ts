import { UpdateUserDto } from '../dto/update-user.dto';
import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
import { Repository } from 'typeorm';
import { RolesService } from '../../access-control/services/roles.service';
export declare class UserUpdateService extends UserBaseService {
    private readonly rolesService;
    constructor(usersRepository: Repository<User>, rolesService: RolesService);
    update(id: number, dto: UpdateUserDto): Promise<User>;
}
