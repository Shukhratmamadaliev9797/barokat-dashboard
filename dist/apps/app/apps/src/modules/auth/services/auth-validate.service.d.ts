import { User } from '@common/entities/user.entity';
import { AuthBaseService } from './auth-base.service';
export declare class AuthValidateService extends AuthBaseService {
    validateUser(username: string, password: string): Promise<User | null>;
}
