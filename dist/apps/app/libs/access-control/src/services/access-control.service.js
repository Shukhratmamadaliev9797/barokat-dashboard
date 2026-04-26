"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessControlService = void 0;
const common_1 = require("@nestjs/common");
let AccessControlService = class AccessControlService {
    getPermissionCodesFromRoles(roles = []) {
        const codes = new Set();
        for (const role of roles) {
            for (const permission of role.permissions || []) {
                if (permission?.code)
                    codes.add(permission.code.toLowerCase());
            }
        }
        return codes;
    }
    hasSystemRole(roles = []) {
        return roles.some((role) => role.isSystem);
    }
    matchRequirement(requirement, permissions) {
        const code = this.toCode(requirement);
        return permissions.has(code) || permissions.has(`${requirement.module}:*`);
    }
    deriveRequirementFromRequest(method, path) {
        const normalizedMethod = (method || 'GET').toUpperCase();
        const sanitizedPath = (path || '/')
            .split('?')[0]
            .replace(/^\/+/, '')
            .toLowerCase();
        const segments = sanitizedPath.split('/');
        const moduleSegment = segments[0] === 'api' ? segments[1] : segments[0] || 'root';
        const action = this.mapMethodToAction(normalizedMethod);
        return { module: moduleSegment ?? 'root', action };
    }
    toCode(req) {
        return `${req.module}:${req.action}`.toLowerCase();
    }
    mapMethodToAction(method) {
        switch (method) {
            case 'POST':
                return 'create';
            case 'PUT':
            case 'PATCH':
                return 'update';
            case 'DELETE':
                return 'delete';
            default:
                return 'read';
        }
    }
};
exports.AccessControlService = AccessControlService;
exports.AccessControlService = AccessControlService = __decorate([
    (0, common_1.Injectable)()
], AccessControlService);
//# sourceMappingURL=access-control.service.js.map