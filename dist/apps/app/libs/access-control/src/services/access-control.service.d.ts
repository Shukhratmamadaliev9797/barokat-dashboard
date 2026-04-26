import { ModulePermissionRequirement } from '../types/module-permission-requirement';
import { Role } from '../entities/role.entity';
export declare class AccessControlService {
    getPermissionCodesFromRoles(roles?: Role[]): Set<string>;
    hasSystemRole(roles?: Role[]): boolean;
    matchRequirement(requirement: ModulePermissionRequirement, permissions: Set<string>): boolean;
    deriveRequirementFromRequest(method: string, path: string): ModulePermissionRequirement;
    private toCode;
    private mapMethodToAction;
}
