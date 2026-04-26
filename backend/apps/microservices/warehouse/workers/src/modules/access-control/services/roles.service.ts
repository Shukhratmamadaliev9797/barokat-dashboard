import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from '@access-control/entities/role.entity';
import { User } from '@common/entities/user.entity';
import { PermissionsService } from './permissions.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { UpdateRoleDto } from '../dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly repo: Repository<Role>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly permissionsService: PermissionsService,
  ) {}

  findAll(): Promise<Role[]> {
    return this.repo.find({ where: { isActive: true }, order: { name: 'ASC' } });
  }

  findOne(id: number): Promise<Role | null> {
    return this.repo.findOne({ where: { id, isActive: true } });
  }

  findByIds(ids: number[]): Promise<Role[]> {
    if (!ids?.length) return Promise.resolve([]);
    return this.repo.find({ where: { id: In(ids), isActive: true } });
  }

  findByNames(names: string[]): Promise<Role[]> {
    if (!names?.length) return Promise.resolve([]);
    return this.repo.find({
      where: names.map((name) => ({ name, isActive: true })),
    });
  }

  async create(dto: CreateRoleDto): Promise<Role> {
    const exists = await this.repo.findOne({
      where: { name: dto.name, isActive: true },
    });
    if (exists) throw new BadRequestException('Bunday rol mavjud');

    const permissions = await this.permissionsService.findByIds(
      dto.permissionIds,
    );
    if (permissions.length !== dto.permissionIds.length) {
      throw new BadRequestException('Permissionlardan biri topilmadi');
    }

    const role = this.repo.create({
      name: dto.name.toLowerCase(),
      permissions,
    });
    return this.repo.save(role);
  }

  async update(id: number, dto: UpdateRoleDto): Promise<Role> {
    const role = await this.repo.findOne({ where: { id, isActive: true } });
    if (!role) throw new NotFoundException('Rol topilmadi');

    if (dto.permissionIds !== undefined) {
      const permissions = await this.permissionsService.findByIds(
        dto.permissionIds,
      );
      if (permissions.length !== dto.permissionIds.length) {
        throw new BadRequestException('Permissionlardan biri topilmadi');
      }
      role.permissions = permissions;
    }

    if (dto.name) role.name = dto.name.toLowerCase();

    return this.repo.save(role);
  }

  async remove(id: number): Promise<void> {
    const role = await this.repo.findOne({ where: { id, isActive: true } });
    if (!role) throw new NotFoundException('Rol topilmadi');

    const linkedUsersCount = await this.userRepo.count({
      where: { roleId: id, isActive: true },
    });
    if (linkedUsersCount > 0) {
      throw new BadRequestException(
        "Rolga biriktirilgan foydalanuvchilar mavjud. Avval foydalanuvchilar rolini o'zgartiring.",
      );
    }

    role.isActive = false;
    role.deletedAt = new Date();
    await this.repo.save(role);
  }
}
