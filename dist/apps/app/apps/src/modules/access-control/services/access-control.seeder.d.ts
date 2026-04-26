import { OnModuleInit } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { RolesService } from './roles.service';
export declare class AccessControlSeeder implements OnModuleInit {
    private readonly permissions;
    private readonly roles;
    private readonly logger;
    constructor(permissions: PermissionsService, roles: RolesService);
    onModuleInit(): Promise<void>;
    private ensurePermissions;
    private ensureRoles;
}
