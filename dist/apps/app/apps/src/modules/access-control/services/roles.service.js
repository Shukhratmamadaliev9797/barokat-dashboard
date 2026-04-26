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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const role_entity_1 = require("../../../../../libs/access-control/src/entities/role.entity");
const permissions_service_1 = require("./permissions.service");
let RolesService = class RolesService {
    repo;
    permissionsService;
    constructor(repo, permissionsService) {
        this.repo = repo;
        this.permissionsService = permissionsService;
    }
    findAll() {
        return this.repo.find({ order: { name: 'ASC' } });
    }
    findOne(id) {
        return this.repo.findOne({ where: { id } });
    }
    findByIds(ids) {
        if (!ids?.length)
            return Promise.resolve([]);
        return this.repo.find({ where: { id: (0, typeorm_2.In)(ids) } });
    }
    findByNames(names) {
        if (!names?.length)
            return Promise.resolve([]);
        return this.repo.find({
            where: names.map((name) => ({ name })),
        });
    }
    async create(dto) {
        const exists = await this.repo.findOne({ where: { name: dto.name } });
        if (exists)
            throw new common_1.BadRequestException('Bunday rol mavjud');
        const permissions = await this.permissionsService.findByIds(dto.permissionIds);
        if (permissions.length !== dto.permissionIds.length) {
            throw new common_1.BadRequestException('Permissionlardan biri topilmadi');
        }
        const role = this.repo.create({
            name: dto.name.toLowerCase(),
            description: dto.description,
            isSystem: dto.isSystem ?? false,
            permissions,
        });
        return this.repo.save(role);
    }
    async update(id, dto) {
        const role = await this.repo.findOne({ where: { id } });
        if (!role)
            throw new common_1.NotFoundException('Rol topilmadi');
        if (role.isSystem && dto.name && dto.name !== role.name) {
            throw new common_1.BadRequestException('Tizim roli yangi nomga o\'zgartirilmaydi');
        }
        if (dto.permissionIds?.length) {
            const permissions = await this.permissionsService.findByIds(dto.permissionIds);
            if (permissions.length !== dto.permissionIds.length) {
                throw new common_1.BadRequestException('Permissionlardan biri topilmadi');
            }
            role.permissions = permissions;
        }
        if (dto.name)
            role.name = dto.name.toLowerCase();
        if (dto.description !== undefined)
            role.description = dto.description;
        return this.repo.save(role);
    }
    async remove(id) {
        const role = await this.repo.findOne({ where: { id } });
        if (!role)
            throw new common_1.NotFoundException('Rol topilmadi');
        if (role.isSystem) {
            throw new common_1.BadRequestException('Tizim roli o\'chirib bo\'lmaydi');
        }
        await this.repo.remove(role);
    }
};
exports.RolesService = RolesService;
exports.RolesService = RolesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        permissions_service_1.PermissionsService])
], RolesService);
//# sourceMappingURL=roles.service.js.map