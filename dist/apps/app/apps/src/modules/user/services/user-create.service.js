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
exports.UserCreateService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../../../../../libs/common/src/entities/user.entity");
const user_base_service_1 = require("./user-base.service");
const typeorm_2 = require("typeorm");
const roles_service_1 = require("../../access-control/services/roles.service");
const DEFAULT_ROLE = 'user';
let UserCreateService = class UserCreateService extends user_base_service_1.UserBaseService {
    rolesService;
    constructor(usersRepository, rolesService) {
        super(usersRepository);
        this.rolesService = rolesService;
    }
    async create(dto) {
        await this.ensureUsernameUnique(dto.username);
        const hash = await this.hashPassword(dto.password);
        const roles = await this.resolveRoles(dto.roleIds);
        const user = this.usersRepository.create({
            username: dto.username,
            password: hash,
            roles,
        });
        return this.usersRepository.save(user);
    }
    async resolveRoles(roleIds) {
        if (roleIds?.length) {
            const roles = await this.rolesService.findByIds(roleIds);
            if (roles.length !== roleIds.length) {
                throw new common_1.BadRequestException('Belgilangan rollardan biri topilmadi');
            }
            return roles;
        }
        const [role] = await this.rolesService.findByNames([DEFAULT_ROLE]);
        if (!role) {
            throw new common_1.BadRequestException('Standart foydalanuvchi roli topilmadi, administrator bilan bog\'laning');
        }
        return [role];
    }
};
exports.UserCreateService = UserCreateService;
exports.UserCreateService = UserCreateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        roles_service_1.RolesService])
], UserCreateService);
//# sourceMappingURL=user-create.service.js.map