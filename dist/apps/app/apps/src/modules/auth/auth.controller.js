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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const public_decorator_1 = require("../../../../libs/access-control/src/decorators/public.decorator");
const module_permission_decorator_1 = require("../../../../libs/access-control/src/decorators/module-permission.decorator");
const auth_response_dto_1 = require("./dto/auth-response.dto");
const login_auth_dto_1 = require("./dto/login-auth.dto");
const refresh_auth_dto_1 = require("./dto/refresh-auth.dto");
const auth_service_1 = require("./services/auth.service");
const user_transformer_1 = require("../user/transformers/user.transformer");
let AuthController = class AuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    async login(dto) {
        const user = await this.auth.validateUser(dto.username, dto.password);
        if (!user)
            throw new common_1.UnauthorizedException('Login yoki parol noto‘g‘ri');
        const tokens = await this.auth.login(user);
        return { user: (0, user_transformer_1.toUserResponse)(user), auth: tokens };
    }
    async refresh(dto) {
        const { user, tokens } = await this.auth.refresh(dto.refresh_token);
        return { user: (0, user_transformer_1.toUserResponse)(user), auth: tokens };
    }
    async me(headers) {
        const rawAuth = (headers['authorization'] ??
            headers['Authorization'] ??
            headers['AUTHORIZATION']);
        const xToken = (headers['x-access-token'] ??
            headers['X-Access-Token'] ??
            headers['xAccessToken']);
        const fromAuthHeader = typeof rawAuth === 'string' && rawAuth.trim().length > 0
            ? rawAuth.trim()
            : undefined;
        const headerToken = typeof xToken === 'string' && xToken.trim().length > 0
            ? xToken.trim()
            : undefined;
        if (!fromAuthHeader && !headerToken) {
            throw new common_1.UnauthorizedException('Sarlavhalarda token topilmadi');
        }
        const tokenSource = fromAuthHeader ?? headerToken;
        const parts = tokenSource.split(/\s+/);
        const token = parts.length === 1 ? parts[0] : parts[parts.length - 1];
        if (!token)
            throw new common_1.UnauthorizedException('Sarlavhada token bo‘sh');
        return this.auth.meFromToken(token);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('login'),
    (0, swagger_1.ApiBody)({ type: login_auth_dto_1.LoginAuthDto }),
    (0, swagger_1.ApiOkResponse)({ type: auth_response_dto_1.AuthResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_auth_dto_1.LoginAuthDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('refresh'),
    (0, swagger_1.ApiBody)({ type: refresh_auth_dto_1.RefreshAuthDto }),
    (0, swagger_1.ApiOkResponse)({ type: auth_response_dto_1.AuthResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [refresh_auth_dto_1.RefreshAuthDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOkResponse)({ type: auth_response_dto_1.AuthResponseDto }),
    (0, module_permission_decorator_1.ModulePermissions)({ module: 'auth', action: 'read' }),
    __param(0, (0, common_1.Headers)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "me", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('Auth'),
    (0, common_1.Controller)('api/auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map