"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserBaseService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const bcrypt = __importStar(require("bcrypt"));
const pagination_util_1 = require("../../../../../libs/common/src/utils/pagination.util");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../../../../libs/common/src/entities/user.entity");
const HASH_ROUNDS = 10;
let UserBaseService = class UserBaseService {
    usersRepository;
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    toView(u) {
        return {
            id: u.id,
            username: u.username,
            roles: u.roles ?? [],
            permissions: this.collectPermissions(u.roles),
            createdAt: u.createdAt,
            updatedAt: u.updatedAt,
        };
    }
    collectPermissions(roles = []) {
        const map = new Map();
        for (const role of roles) {
            for (const permission of role.permissions || []) {
                if (!map.has(permission.id)) {
                    map.set(permission.id, permission);
                }
            }
        }
        return Array.from(map.values());
    }
    async getActiveUserOrThrow(id) {
        const user = await this.usersRepository.findOne({
            where: { id, isActive: true },
        });
        if (!user)
            throw new common_1.NotFoundException('Foydalanuvchi topilmadi');
        return user;
    }
    async ensureUsernameUnique(username, excludeUserId) {
        const exists = await this.usersRepository.findOne({ where: { username } });
        if (exists && exists.id !== excludeUserId) {
            throw new common_1.BadRequestException('Foydalanuvchi nomi allaqachon mavjud');
        }
    }
    hashPassword(plain) {
        return bcrypt.hash(plain, HASH_ROUNDS);
    }
    async listActive(query) {
        const page = await (0, pagination_util_1.paginateAndFilter)(this.usersRepository, query, {
            isActive: true,
        });
        return {
            ...page,
            results: page.results.map((u) => this.toView(u)),
        };
    }
};
exports.UserBaseService = UserBaseService;
exports.UserBaseService = UserBaseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UserBaseService);
//# sourceMappingURL=user-base.service.js.map