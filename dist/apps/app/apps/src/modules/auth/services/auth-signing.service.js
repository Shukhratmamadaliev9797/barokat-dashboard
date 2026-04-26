"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthSigningService = void 0;
const common_1 = require("@nestjs/common");
const auth_base_service_1 = require("./auth-base.service");
let AuthSigningService = class AuthSigningService extends auth_base_service_1.AuthBaseService {
    async signTokens(user) {
        const payload = { sub: user.id, username: user.username };
        const [access_token, refresh_token] = await Promise.all([
            this.jwt.signAsync(payload, {
                secret: this.accessSecret,
                expiresIn: this.accessExpires,
            }),
            this.jwt.signAsync(payload, {
                secret: this.refreshSecret,
                expiresIn: this.refreshExpires,
            }),
        ]);
        return { access_token, refresh_token };
    }
    async verifyAccess(token) {
        return this.jwt.verifyAsync(token, {
            secret: this.accessSecret,
        });
    }
    async verifyRefresh(token) {
        return this.jwt.verifyAsync(token, {
            secret: this.refreshSecret,
        });
    }
    decodeSub(token) {
        const decoded = this.jwt.decode(token);
        if (!decoded || typeof decoded !== 'object' || !('sub' in decoded)) {
            return undefined;
        }
        const anyDec = decoded;
        return typeof anyDec.sub === 'number' ? anyDec.sub : undefined;
    }
};
exports.AuthSigningService = AuthSigningService;
exports.AuthSigningService = AuthSigningService = __decorate([
    (0, common_1.Injectable)()
], AuthSigningService);
//# sourceMappingURL=auth-signing.service.js.map