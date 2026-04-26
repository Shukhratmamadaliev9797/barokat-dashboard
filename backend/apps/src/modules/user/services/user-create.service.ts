// src/user/services/user-create.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
import { Repository } from 'typeorm';
import { RolesService } from '../../access-control/services/roles.service';

@Injectable()
export class UserCreateService extends UserBaseService {
  constructor(
    @InjectRepository(User)
    usersRepository: Repository<User>,
    private readonly rolesService: RolesService,
  ) {
    super(usersRepository);
  }

  async create(dto: CreateUserDto): Promise<User> {
    await this.ensureUsernameUnique(dto.username);

    const hash = await this.hashPassword(dto.password);
    const role = await this.resolveRole(dto.roleId);
    const user = this.usersRepository.create({
      username: dto.username,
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
    return this.usersRepository.save(user);
  }

  private async resolveRole(roleId: number) {
    const role = await this.rolesService.findOne(roleId);
    if (!role) {
      throw new BadRequestException('Belgilangan rol topilmadi');
    }
    return role;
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

