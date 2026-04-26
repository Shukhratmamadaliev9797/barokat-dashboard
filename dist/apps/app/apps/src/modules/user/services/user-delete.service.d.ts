import { UserBaseService } from './user-base.service';
export declare class UserDeleteService extends UserBaseService {
    remove(id: number): Promise<void>;
}
