import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
export declare class UserFindByUsernameService extends UserBaseService {
    findByUsername(username: string): Promise<User | null>;
}
