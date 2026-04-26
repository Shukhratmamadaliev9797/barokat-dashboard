import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateUserDto } from '../dto/update-user.dto';
import { User } from '@common/entities/user.entity';
import { UserBaseService } from './user-base.service';
import { Repository } from 'typeorm';
import { RolesService } from '../../access-control/services/roles.service';

@Injectable()
export class UserUpdateService extends UserBaseService {
  constructor(
    @InjectRepository(User)
    usersRepository: Repository<User>,
    private readonly rolesService: RolesService,
  ) {
    super(usersRepository);
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.getActiveUserOrThrow(id);

    if (dto.username && dto.username !== user.username) {
      await this.ensureUsernameUnique(dto.username, id);
      user.username = dto.username;
    }

    if (dto.password) {
      user.password = await this.hashPassword(dto.password);
    }

    if (dto.name !== undefined) {
      user.name = toNullable(dto.name);
    }

    if (dto.surname !== undefined) {
      user.surname = toNullable(dto.surname);
    }

    if (dto.phoneNumber !== undefined) {
      user.phoneNumber = toNullable(dto.phoneNumber);
    }

    if (dto.email !== undefined) {
      user.email = toNullable(dto.email);
    }

    if (dto.address !== undefined) {
      user.address = toNullable(dto.address);
    }

    if (dto.monthlySalary !== undefined) {
      user.monthlySalary = toNullableMoney(dto.monthlySalary);
    }

    if (dto.arrivalTime !== undefined) {
      user.arrivalTime = toNullableTime(dto.arrivalTime);
    }

    if (dto.departureTime !== undefined) {
      user.departureTime = toNullableTime(dto.departureTime);
    }

    if (dto.employmentStatus !== undefined) {
      user.employmentStatus = dto.employmentStatus;
    }

    if (dto.roleId) {
      const role = await this.rolesService.findOne(dto.roleId);
      if (!role) {
        throw new BadRequestException('Belgilangan rol topilmadi');
      }
      user.role = role;
      user.roleId = role.id;
    }

    return this.usersRepository.save(user);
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
