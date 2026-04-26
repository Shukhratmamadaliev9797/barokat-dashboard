import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AccessControlService } from '../services/access-control.service';
declare const JwtAccessGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export declare class JwtAccessGuard extends JwtAccessGuard_base {
    private readonly reflector;
    private readonly accessControl;
    constructor(reflector: Reflector, accessControl: AccessControlService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
export {};
