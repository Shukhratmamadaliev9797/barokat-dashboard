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
exports.AuthBaseService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../../../../libs/common/src/entities/user.entity");
let AuthBaseService = class AuthBaseService {
    jwt;
    config;
    usersRepo;
    constructor(jwt, config, usersRepo) {
        this.jwt = jwt;
        this.config = config;
        this.usersRepo = usersRepo;
    }
    get accessSecret() {
        return this.config.get('JWT_SECRET', { infer: true }) || 'changeme';
    }
    get refreshSecret() {
        return (this.config.get('JWT_REFRESH_SECRET', { infer: true }) ||
            'changeme');
    }
    get accessExpires() {
        return this.config.get('JWT_EXPIRES') || '15m';
    }
    get refreshExpires() {
        return this.config.get('JWT_REFRESH_EXPIRES') || '7d';
    }
};
exports.AuthBaseService = AuthBaseService;
exports.AuthBaseService = AuthBaseService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        typeorm_2.Repository])
], AuthBaseService);
//# sourceMappingURL=auth-base.service.js.map