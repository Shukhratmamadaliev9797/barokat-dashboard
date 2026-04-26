import { Injectable, Logger } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { RolesService } from './roles.service';

type RoleSeed = {
  name: string;
  permissionIds: number[];
};

@Injectable()
export class AccessControlSeeder {
  private readonly logger = new Logger(AccessControlSeeder.name);

  constructor(
    private readonly permissions: PermissionsService,
    private readonly roles: RolesService,
  ) {}

  async ensureRoles(): Promise<void> {
    const permissions = await this.permissions.listAll();

    const roleSeeds: RoleSeed[] = [
      {
        name: 'admin',
        permissionIds: permissions
          .filter(
            (p) =>
              !p.path.startsWith('/api/users') &&
              !p.path.startsWith('/api/roles') &&
              !p.path.startsWith('/api/permissions'),
          )
          .map((p) => p.id),
      },
      {
        name: 'user',
        permissionIds: permissions
          .filter((p) => p.method === 'GET')
          .map((p) => p.id),
      },
      {
        name: 'seller',
        permissionIds: permissions
          .filter(
            (p) =>
              (p.path.startsWith('/api/pos') && p.method === 'GET') ||
              (p.path.startsWith('/api/sale-documents') &&
                ['GET', 'POST', 'PATCH'].includes(p.method)),
          )
          .map((p) => p.id),
      },
      {
        name: 'branch_user',
        permissionIds: permissions
          .filter((p) => this.isBranchPermission(p.path))
          .map((p) => p.id),
      },
    ];

    for (const seed of roleSeeds) {
      await this.ensureRole(seed);
    }
  }

  private async ensureRole(seed: RoleSeed): Promise<void> {
    const [existing] = await this.roles.findByNames([seed.name]);
    if (!existing) {
      await this.roles.create({
        name: seed.name,
        permissionIds: seed.permissionIds,
      });
      this.logger.log(
        `Role seed created: ${seed.name} (permissions=${seed.permissionIds.length})`,
      );
      return;
    }

    const currentPermissionIds = existing.permissions
      .map((permission) => permission.id)
      .sort((a, b) => a - b);
    const nextPermissionIds = [...seed.permissionIds].sort((a, b) => a - b);

    const samePermissions =
      currentPermissionIds.length === nextPermissionIds.length &&
      currentPermissionIds.every((value, index) => value === nextPermissionIds[index]);

    if (samePermissions) {
      return;
    }

    await this.roles.update(existing.id, {
      permissionIds: seed.permissionIds,
    });
    this.logger.log(
      `Role seed updated: ${seed.name} (permissions=${seed.permissionIds.length})`,
    );
  }

  private isBranchPermission(path: string): boolean {
    return (
      path.startsWith('/api/auth/me') ||
      path.startsWith('/api/auth/refresh') ||
      path.startsWith('/api/auth/logout') ||
      path.startsWith('/api/book-variants') ||
      path.startsWith('/api/books') ||
      path.startsWith('/api/branch') ||
      path.startsWith('/api/branch-') ||
      path.startsWith('/api/replenishment-requests')
    );
  }
}
