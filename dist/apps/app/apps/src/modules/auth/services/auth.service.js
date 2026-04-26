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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../../../../libs/common/src/entities/user.entity");
const user_transformer_1 = require("../../user/transformers/user.transformer");
const auth_validate_service_1 = require("./auth-validate.service");
const auth_refresh_service_1 = require("./auth-refresh.service");
const auth_signing_service_1 = require("./auth-signing.service");
let AuthService = class AuthService {
    signing;
    validator;
    refresher;
    usersRepo;
    constructor(signing, validator, refresher, usersRepo) {
        this.signing = signing;
        this.validator = validator;
        this.refresher = refresher;
        this.usersRepo = usersRepo;
    }
    async validateUser(username, password) {
        return this.validator.validateUser(username, password);
    }
    async login(user) {
        return this.signing.signTokens(user);
    }
    async refresh(refreshToken) {
        return this.refresher.refresh(refreshToken);
    }
    async meFromToken(token) {
        if (!token)
            throw new common_1.BadRequestException('Token kerak');
        let sub;
        try {
            const payload = await this.signing.verifyAccess(token);
            sub = payload?.sub;
        }
        catch {
            try {
                const payload = await this.signing.verifyRefresh(token);
                sub = payload?.sub;
            }
            catch {
                sub = this.signing.decodeSub(token);
                if (!sub) {
                    throw new common_1.UnauthorizedException('Kirish tokeni noto‘g‘ri');
                }
            }
        }
        const user = await this.usersRepo.findOne({
            where: { id: sub, isActive: true },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('Foydalanuvchi topilmadi yoki faol emas');
        }
        const tokens = await this.signing.signTokens(user);
        return { user: (0, user_transformer_1.toUserResponse)(user), auth: tokens };
    }
    logout() {
        return { message: 'Tizimdan chiqildi' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [auth_signing_service_1.AuthSigningService,
        auth_validate_service_1.AuthValidateService,
        auth_refresh_service_1.AuthRefreshService,
        typeorm_2.Repository])
], AuthService);
//# sourceMappingURL=auth.service.js.map