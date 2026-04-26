"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MODULE_PERMISSIONS_KEY = void 0;
exports.ModulePermissions = ModulePermissions;
const common_1 = require("@nestjs/common");
exports.MODULE_PERMISSIONS_KEY = 'module_permissions';
function ModulePermissions(...requirements) {
    return (0, common_1.SetMetadata)(exports.MODULE_PERMISSIONS_KEY, requirements);
}
//# sourceMappingURL=module-permission.decorator.js.map