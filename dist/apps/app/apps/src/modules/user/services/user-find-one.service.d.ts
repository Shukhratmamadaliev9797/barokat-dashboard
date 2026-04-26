import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
export declare class UserFindOneService extends UserBaseService {
    findOne(id: number): Promise<User | null>;
}
