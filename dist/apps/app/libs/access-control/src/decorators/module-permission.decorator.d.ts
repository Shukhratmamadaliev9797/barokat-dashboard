import { ModulePermissionRequirement } from '../types/module-permission-requirement';
export declare const MODULE_PERMISSIONS_KEY = "module_permissions";
export declare function ModulePermissions(...requirements: ModulePermissionRequirement[]): import("@nestjs/common").CustomDecorator<string>;
