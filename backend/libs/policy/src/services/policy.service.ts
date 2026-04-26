import { Injectable } from '@nestjs/common';
import { PolicyContext, PolicyDecision } from '../types/policy.types';
import { AccessControlService } from '@access-control/services/access-control.service';
import { Role } from '@access-control/entities/role.entity';

@Injectable()
export class PolicyService {
  constructor(private readonly accessControl: AccessControlService) {}

  decide(context: PolicyContext): PolicyDecision {
    const role = (context.role ?? null) as Role | null;
    if (!role) return 'deny';

    const method = (context.method ?? '').toUpperCase();
    const path = context.path ?? '';
    const permissions = this.accessControl.getPermissionKeysFromRole(role);
    const granted = this.accessControl.matchRequest(method, path, permissions);

    return granted ? 'allow' : 'deny';
  }
}
