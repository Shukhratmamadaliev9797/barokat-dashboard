import { Extender } from './base.entity';
import { Role } from '@access-control/entities/role.entity';
export declare class User extends Extender {
    username: string;
    password: string;
    roles: Role[];
}
