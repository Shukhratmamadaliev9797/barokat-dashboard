import { Extender } from '@common/entities/base.entity';
export declare class Permission extends Extender {
    code: string;
    module: string;
    action: string;
    method: string;
    path: string;
    description?: string;
}
