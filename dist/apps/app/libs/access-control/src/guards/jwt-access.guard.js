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
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtAccessGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const passport_1 = require("@nestjs/passport");
const module_permission_decorator_1 = require("../decorators/module-permission.decorator");
const access_control_service_1 = require("../services/access-control.service");
const public_decorator_1 = require("../decorators/public.decorator");
const public_paths_1 = require("../constants/public-paths");
let JwtAccessGuard = class JwtAccessGuard extends (0, passport_1.AuthGuard)('jwt') {
    reflector;
    accessControl;
    constructor(reflector, accessControl) {
        super();
        this.reflector = reflector;
        this.accessControl = accessControl;
    }
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const method = (req.method || '').toUpperCase();
        const url = req.url || '';
        if (method === 'OPTIONS')
            return true;
        const isPublic = this.reflector.getAllAndOverride(public_decorator_1.IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic || public_paths_1.PUBLIC_PATHS.some((rx) => rx.test(url)))
            return true;
        await super.canActivate(context);
        const user = req.user;
        if (!user)
            throw new common_1.UnauthorizedException('Avtorizatsiya talab qilinadi.');
        if (this.accessControl.hasSystemRole(user.roles))
            return true;
        let requirements = this.reflector.getAllAndOverride(module_permission_decorator_1.MODULE_PERMISSIONS_KEY, [context.getHandler(), context.getClass()]) ?? [];
        if (requirements.length === 0) {
            requirements = [
                this.accessControl.deriveRequirementFromRequest(method, url),
            ];
        }
        const permissions = this.accessControl.getPermissionCodesFromRoles(user.roles);
        const granted = requirements.some((requirement) => this.accessControl.matchRequirement(requirement, permissions));
        if (!granted) {
            throw new common_1.ForbiddenException('Ushbu amal uchun ruxsat yo\'q');
        }
        return true;
    }
};
exports.JwtAccessGuard = JwtAccessGuard;
exports.JwtAccessGuard = JwtAccessGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        access_control_service_1.AccessControlService])
], JwtAccessGuard);
//# sourceMappingURL=jwt-access.guard.js.map