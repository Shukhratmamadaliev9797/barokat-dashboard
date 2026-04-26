"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AccessControlSeeder_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessControlSeeder = void 0;
const common_1 = require("@nestjs/common");
const permissions_service_1 = require("./permissions.service");
const roles_service_1 = require("./roles.service");
const DEFAULT_PERMISSIONS = [
    {
        code: 'users:read',
        module: 'users',
        action: 'read',
        method: 'GET',
        path: '/api/users',
        description: 'Read user list',
    },
    {
        code: 'users:create',
        module: 'users',
        action: 'create',
        method: 'POST',
        path: '/api/users',
        description: 'Create user',
    },
    {
        code: 'users:update',
        module: 'users',
        action: 'update',
        method: 'PATCH',
        path: '/api/users/:id',
        description: 'Update user',
    },
    {
        code: 'users:delete',
        module: 'users',
        action: 'delete',
        method: 'DELETE',
        path: '/api/users/:id',
        description: 'Delete user',
    },
    {
        code: 'roles:read',
        module: 'roles',
        action: 'read',
        method: 'GET',
        path: '/api/roles',
        description: 'Read roles',
    },
    {
        code: 'roles:create',
        module: 'roles',
        action: 'create',
        method: 'POST',
        path: '/api/roles',
        description: 'Create role',
    },
    {
        code: 'roles:update',
        module: 'roles',
        action: 'update',
        method: 'PATCH',
        path: '/api/roles/:id',
        description: 'Update role',
    },
    {
        code: 'roles:delete',
        module: 'roles',
        action: 'delete',
        method: 'DELETE',
        path: '/api/roles/:id',
        description: 'Delete role',
    },
    {
        code: 'permissions:read',
        module: 'permissions',
        action: 'read',
        method: 'GET',
        path: '/api/permissions',
        description: 'Read permissions',
    },
    {
        code: 'permissions:create',
        module: 'permissions',
        action: 'create',
        method: 'POST',
        path: '/api/permissions',
        description: 'Create permission',
    },
    {
        code: 'permissions:update',
        module: 'permissions',
        action: 'update',
        method: 'PATCH',
        path: '/api/permissions/:id',
        description: 'Update permission',
    },
    {
        code: 'permissions:delete',
        module: 'permissions',
        action: 'delete',
        method: 'DELETE',
        path: '/api/permissions/:id',
        description: 'Delete permission',
    },
    {
        code: 'auth:read',
        module: 'auth',
        action: 'read',
        method: 'GET',
        path: '/api/auth/me',
        description: 'View own session details',
    },
    {
        code: 'buildings:read',
        module: 'buildings',
        action: 'read',
        method: 'GET',
        path: '/buildings',
        description: 'List all buildings',
    },
    {
        code: 'buildings:create',
        module: 'buildings',
        action: 'create',
        method: 'POST',
        path: '/buildings',
        description: 'Create a building',
    },
    {
        code: 'buildings:update',
        module: 'buildings',
        action: 'update',
        method: 'PATCH',
        path: '/buildings/:id',
        description: 'Update a building',
    },
    {
        code: 'buildings:delete',
        module: 'buildings',
        action: 'delete',
        method: 'DELETE',
        path: '/buildings/:id',
        description: 'Remove a building',
    },
];
let AccessControlSeeder = AccessControlSeeder_1 = class AccessControlSeeder {
    permissions;
    roles;
    logger = new common_1.Logger(AccessControlSeeder_1.name);
    constructor(permissions, roles) {
        this.permissions = permissions;
        this.roles = roles;
    }
    async onModuleInit() {
        await this.ensurePermissions();
        await this.ensureRoles();
    }
    async ensurePermissions() {
        const existing = await this.permissions.findAll();
        const missing = DEFAULT_PERMISSIONS.filter((perm) => !existing.some((e) => e.code === perm.code));
        for (const perm of missing) {
            await this.permissions.create(perm);
            this.logger.log(`Permission seed created: ${perm.code}`);
        }
    }
    async ensureRoles() {
        const permissions = await this.permissions.findAll();
        const byCode = new Map(permissions.map((p) => [p.code, p]));
        const allCodes = Array.from(byCode.keys());
        const roleSeeds = [
            {
                name: 'super_admin',
                description: 'Full access to every module',
                isSystem: true,
                permissionIds: permissions.map((p) => p.id),
            },
            {
                name: 'admin',
                description: 'Manage users, roles and permissions',
                isSystem: true,
                permissionIds: allCodes
                    .filter((code) => code.startsWith('users:') ||
                    code.startsWith('roles:') ||
                    code.startsWith('permissions:'))
                    .map((code) => byCode.get(code)?.id)
                    .filter(Boolean),
            },
            {
                name: 'user',
                description: 'Readonly user access',
                isSystem: true,
                permissionIds: ['users:read', 'auth:read']
                    .map((code) => byCode.get(code)?.id)
                    .filter(Boolean),
            },
        ];
        for (const seed of roleSeeds) {
            const existing = await this.roles.findByNames([seed.name]);
            if (existing.length > 0)
                continue;
            await this.roles.create({
                name: seed.name,
                description: seed.description,
                isSystem: seed.isSystem,
                permissionIds: seed.permissionIds,
            });
            this.logger.log(`Role seed created: ${seed.name}`);
        }
    }
};
exports.AccessControlSeeder = AccessControlSeeder;
exports.AccessControlSeeder = AccessControlSeeder = AccessControlSeeder_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [permissions_service_1.PermissionsService,
        roles_service_1.RolesService])
], AccessControlSeeder);
//# sourceMappingURL=access-control.seeder.js.map