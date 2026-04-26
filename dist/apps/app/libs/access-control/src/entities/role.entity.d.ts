import { Extender } from '@common/entities/base.entity';
import { Permission } from './permission.entity';
export declare class Role extends Extender {
    name: string;
    description?: string;
    isSystem: boolean;
    permissions: Permission[];
}
