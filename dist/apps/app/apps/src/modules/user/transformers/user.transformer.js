"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toUserResponse = toUserResponse;
function toUserResponse(user) {
    const roles = user.roles?.map((role) => ({
        id: role.id,
        name: role.name,
        description: role.description,
        permissions: role.permissions?.map((permission) => ({
            id: permission.id,
            code: permission.code,
            module: permission.module,
            action: permission.action,
        })) ?? [],
    })) ?? [];
    const permissionsMap = new Map();
    for (const role of roles) {
        for (const permission of role.permissions) {
            if (!permissionsMap.has(permission.id)) {
                permissionsMap.set(permission.id, permission);
            }
        }
    }
    return {
        id: user.id,
        username: user.username,
        roles,
        permissions: Array.from(permissionsMap.values()),
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
}
//# sourceMappingURL=user.transformer.js.map