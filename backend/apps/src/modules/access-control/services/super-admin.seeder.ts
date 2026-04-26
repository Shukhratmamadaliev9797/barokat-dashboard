import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { PermissionsService } from './permissions.service';
import { RolesService } from './roles.service';

const HASH_ROUNDS = 10;

@Injectable()
export class SuperAdminSeeder {
  private readonly logger = new Logger(SuperAdminSeeder.name);

  constructor(
    private readonly config: ConfigService,
    private readonly rolesService: RolesService,
    private readonly permissionsService: PermissionsService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async ensureSuperAdmin(): Promise<void> {
    const role = await this.ensureSuperAdminRole();

    const username =
      this.config.get<string>('SUPER_ADMIN_USERNAME')?.trim() ?? '';
    const password = this.config.get<string>('SUPER_ADMIN_PASSWORD') ?? '';
    const name = this.config.get<string>('SUPER_ADMIN_NAME')?.trim() || null;
    const surname =
      this.config.get<string>('SUPER_ADMIN_SURNAME')?.trim() || null;

    if (!username || !password) {
      this.logger.warn(
        'Super admin bootstrap skipped (SUPER_ADMIN_USERNAME/PASSWORD missing).',
      );
      return;
    }

    const existing = await this.usersRepository.findOne({
      where: { username },
    });
    if (existing) {
      let shouldSave = false;
      if (existing.roleId !== role.id) {
        existing.roleId = role.id;
        existing.role = role;
        shouldSave = true;
      }
      if (name && existing.name !== name) {
        existing.name = name;
        shouldSave = true;
      }
      if (surname && existing.surname !== surname) {
        existing.surname = surname;
        shouldSave = true;
      }
      if (shouldSave) {
        await this.usersRepository.save(existing);
        this.logger.log('Super admin user repaired.');
        return;
      }
      this.logger.log('Super admin already exists.');
      return;
    }
    const passwordHash = await bcrypt.hash(password, HASH_ROUNDS);

    const user = this.usersRepository.create({
      username,
      password: passwordHash,
      name,
      surname,
      role,
      roleId: role.id,
    });
    await this.usersRepository.save(user);
    this.logger.log('Super admin user created.');
  }

  private async ensureSuperAdminRole() {
    const permissionIds = (
      await this.permissionsService.listAll()
    ).map((permission) => permission.id);
    const [existing] = await this.rolesService.findByNames(['super_admin']);
    if (existing) {
      const existingIds = (existing.permissions ?? [])
        .map((permission) => permission.id)
        .sort((a, b) => a - b);
      const nextIds = [...permissionIds].sort((a, b) => a - b);
      const samePermissions =
        existingIds.length === nextIds.length &&
        existingIds.every((value, index) => value === nextIds[index]);
      if (!samePermissions) {
        return this.rolesService.update(existing.id, { permissionIds });
      }
      return existing;
    }

    return this.rolesService.create({
      name: 'super_admin',
      permissionIds,
    });
  }
}
