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
exports.AuthRefreshService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../../../../libs/common/src/entities/user.entity");
const auth_base_service_1 = require("./auth-base.service");
const auth_signing_service_1 = require("./auth-signing.service");
let AuthRefreshService = class AuthRefreshService extends auth_base_service_1.AuthBaseService {
    signing;
    constructor(jwt, config, usersRepo, signing) {
        super(jwt, config, usersRepo);
        this.signing = signing;
    }
    async refresh(refreshToken) {
        if (!refreshToken)
            throw new common_1.BadRequestException('refresh_token majburiy');
        let payload;
        try {
            payload = await this.signing.verifyRefresh(refreshToken);
        }
        catch {
            throw new common_1.UnauthorizedException('Refresh token noto‘g‘ri');
        }
        const user = await this.usersRepo.findOne({
            where: { id: payload.sub, isActive: true },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('Foydalanuvchi topilmadi yoki faol emas');
        }
        const tokens = await this.signing.signTokens(user);
        return { user, tokens };
    }
};
exports.AuthRefreshService = AuthRefreshService;
exports.AuthRefreshService = AuthRefreshService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        typeorm_2.Repository,
        auth_signing_service_1.AuthSigningService])
], AuthRefreshService);
//# sourceMappingURL=auth-refresh.service.js.map