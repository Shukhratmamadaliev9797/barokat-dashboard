// src/user/services/user-create.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
import { DataSource, Repository } from 'typeorm';
import { RolesService } from '../../access-control/services/roles.service';
import { ensureCurrentMonthCycleForEmployee } from '../../advance-payment/services/advance-payment-cycle-seed.helper';

@Injectable()
export class UserCreateService extends UserBaseService {
  constructor(
    @InjectRepository(User)
    usersRepository: Repository<User>,
    private readonly rolesService: RolesService,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {
    super(usersRepository);
  }

  async create(dto: CreateUserDto): Promise<User> {
    const username = await this.resolveUsername(dto);
    const password = this.resolvePassword(dto);

    await this.ensureUsernameUnique(username);

    const hash = await this.hashPassword(password);
    const role = await this.resolveRole(dto.roleId);
    const user = this.usersRepository.create({
      username,
      password: hash,
      name: toNullable(dto.name),
      surname: toNullable(dto.surname),
      phoneNumber: toNullable(dto.phoneNumber),
      email: toNullable(dto.email),
      address: toNullable(dto.address),
      monthlySalary: toNullableMoney(dto.monthlySalary),
      arrivalTime: toNullableTime(dto.arrivalTime),
      departureTime: toNullableTime(dto.departureTime),
      role,
      roleId: role.id,
    });
    const savedUser = await this.usersRepository.save(user);

    await ensureCurrentMonthCycleForEmployee({
      dataSource: this.dataSource,
      employeeId: Number(savedUser.id),
      monthlySalary: savedUser.monthlySalary,
    });

    return savedUser;
  }

  private async resolveUsername(dto: CreateUserDto): Promise<string> {
    const explicitUsername = dto.username?.trim();
    if (explicitUsername) return explicitUsername;

    const base =
      [dto.name, dto.surname]
        .map((value) => String(value ?? '').trim().toLowerCase())
        .filter(Boolean)
        .join('.')
        .replace(/[^a-z0-9._-]+/g, '') || 'worker';

    for (let attempt = 0; attempt < 50; attempt += 1) {
      const suffix = Date.now() + attempt;
      const candidate = `${base}.${suffix}`;
      const exists = await this.usersRepository.findOne({
        where: {
          username: candidate,
          isActive: true,
          employmentStatus: 'active',
        },
      });
      if (!exists) return candidate;
    }
    return `worker.${Date.now()}`;
  }

  private resolvePassword(dto: CreateUserDto): string {
    const explicitPassword = dto.password?.trim();
    if (explicitPassword) return explicitPassword;
    return `Auto_${Date.now()}_${Math.random().toString(36).slice(2, 8)}!`;
  }

  private async resolveRole(roleId?: number) {
    if (typeof roleId === 'number' && Number.isFinite(roleId)) {
      const role = await this.rolesService.findOne(roleId);
      if (!role) {
        throw new BadRequestException('Belgilangan rol topilmadi');
      }
      return role;
    }

    const [defaultRole] = await this.rolesService.findByNames(['user']);
    if (!defaultRole) {
      throw new BadRequestException(
        "Rol tanlanmagan va default 'user' roli topilmadi",
      );
    }
    return defaultRole;
  }
}

function toNullable(value?: string): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

function toNullableMoney(value?: number): string | null {
  if (value === undefined || value === null) return null;
  if (!Number.isFinite(value)) return null;
  return Number(value).toFixed(2);
}

function toNullableTime(value?: string): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}
