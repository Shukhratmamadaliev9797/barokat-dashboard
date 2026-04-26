import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OpenAPIObject } from '@nestjs/swagger';
import { In, Repository } from 'typeorm';
import { Permission } from '../entities/permission.entity';

type PermissionSeed = {
  method: string;
  path: string;
  isActive: boolean;
};

@Injectable()
export class PermissionSyncService {
  private readonly logger = new Logger(PermissionSyncService.name);

  constructor(
    @InjectRepository(Permission)
    private readonly permissions: Repository<Permission>,
  ) {}

  async syncFromSwagger(document: OpenAPIObject): Promise<number> {
    const seeds = extractPermissions(document);
    if (seeds.length === 0) return 0;
    const existing = await this.permissions
      .createQueryBuilder('permission')
      .addSelect(['permission.isActive', 'permission.deletedAt'])
      .getMany();
    const existingMap = new Map(
      existing.map((permission) => [
        `${permission.method} ${permission.path}`,
        permission,
      ]),
    );

    const toInsert: Permission[] = [];
    const toReactivateIds: number[] = [];

    for (const seed of seeds) {
      const key = `${seed.method} ${seed.path}`;
      const current = existingMap.get(key);
      if (!current) {
        toInsert.push(this.permissions.create(seed));
        continue;
      }
      if (current.isActive === false || current.deletedAt) {
        toReactivateIds.push(current.id);
      }
    }

    if (toInsert.length) {
      await this.permissions.save(toInsert);
    }
    if (toReactivateIds.length) {
      await this.permissions.update(
        { id: In(toReactivateIds) },
        { isActive: true, deletedAt: () => 'NULL' },
      );
    }
    this.logger.log(`Permission sync completed (${seeds.length} entries).`);
    return seeds.length;
  }
}

function extractPermissions(document: OpenAPIObject): PermissionSeed[] {
  const out = new Map<string, PermissionSeed>();
  const paths = document.paths ?? {};

  for (const [rawPath, pathItem] of Object.entries(paths)) {
    if (!pathItem) continue;
    const normalizedPath = normalizeSwaggerPath(rawPath);
    for (const [method, operation] of Object.entries(pathItem)) {
      if (!operation) continue;
      const normalizedMethod = method.toUpperCase();
      if (!['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(normalizedMethod)) {
        continue;
      }
      const key = `${normalizedMethod} ${normalizedPath}`;
      if (!out.has(key)) {
        out.set(key, {
          method: normalizedMethod,
          path: normalizedPath,
          isActive: true,
        });
      }
    }
  }

  return Array.from(out.values());
}

function normalizeSwaggerPath(path: string): string {
  const normalized = `/${(path || '').replace(/^\/+/, '')}`;
  return normalized.replace(/\{([^/]+)\}/g, ':$1');
}
