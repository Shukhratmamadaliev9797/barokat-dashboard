import { SetMetadata } from '@nestjs/common';
import { ModulePermissionRequirement } from '../types/module-permission-requirement';

export const MODULE_PERMISSIONS_KEY = 'module_permissions';

export function ModulePermissions(
  ...requirements: ModulePermissionRequirement[]
) {
  return SetMetadata(MODULE_PERMISSIONS_KEY, requirements);
}
