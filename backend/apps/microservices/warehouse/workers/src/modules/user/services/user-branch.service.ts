import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '@common/entities/user.entity';
import { UserBranch } from '@common/entities/user-branch.entity';
import { AssignUserBranchDto } from '../dto/assign-user-branch.dto';
import { UserBranchResponseDto } from '../dto/user-branch-response.dto';

@Injectable()
export class UserBranchService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(UserBranch)
    private readonly userBranchRepository: Repository<UserBranch>,
  ) {}

  async listByUser(userId: number): Promise<UserBranchResponseDto[]> {
    await this.ensureActiveUserExists(userId);
    const rows = await this.userBranchRepository.find({
      where: { userId, isActive: true },
      order: { isPrimary: 'DESC', branchId: 'ASC' },
    });
    return rows.map((row) => this.toResponse(row));
  }

  async assign(userId: number, dto: AssignUserBranchDto): Promise<UserBranchResponseDto[]> {
    await this.ensureActiveUserExists(userId);
    const isPrimary = dto.isPrimary ?? true;

    const existing = await this.userBranchRepository.findOne({
      where: { userId, branchId: dto.branchId, isActive: true },
    });

    if (!existing) {
      const created = this.userBranchRepository.create({
        userId,
        branchId: dto.branchId,
        isPrimary,
      });
      await this.userBranchRepository.save(created);
    } else if (isPrimary && !existing.isPrimary) {
      existing.isPrimary = true;
      await this.userBranchRepository.save(existing);
    }

    if (isPrimary) {
      await this.userBranchRepository
        .createQueryBuilder()
        .update(UserBranch)
        .set({ isPrimary: false })
        .where('user_id = :userId', { userId })
        .andWhere('branch_id != :branchId', { branchId: dto.branchId })
        .andWhere('"isActive" = true')
        .execute();
    }

    return this.listByUser(userId);
  }

  async remove(userId: number, branchId: number): Promise<void> {
    await this.ensureActiveUserExists(userId);
    const row = await this.userBranchRepository.findOne({
      where: { userId, branchId, isActive: true },
    });
    if (!row) {
      throw new NotFoundException('User branch assignment topilmadi');
    }

    row.isActive = false;
    row.deletedAt = new Date();
    await this.userBranchRepository.save(row);

    if (row.isPrimary) {
      const next = await this.userBranchRepository.findOne({
        where: { userId, isActive: true },
        order: { createdAt: 'DESC' },
      });
      if (next) {
        next.isPrimary = true;
        await this.userBranchRepository.save(next);
      }
    }
  }

  async getPrimaryBranchId(userId: number): Promise<number | null> {
    const row = await this.userBranchRepository.findOne({
      where: { userId, isPrimary: true, isActive: true },
      order: { id: 'DESC' },
    });
    if (row) return row.branchId;

    const fallback = await this.userBranchRepository.findOne({
      where: { userId, isActive: true },
      order: { id: 'DESC' },
    });
    return fallback ? fallback.branchId : null;
  }

  private toResponse(row: UserBranch): UserBranchResponseDto {
    return {
      id: row.id,
      userId: row.userId,
      branchId: row.branchId,
      isPrimary: row.isPrimary,
    };
  }

  private async ensureActiveUserExists(userId: number): Promise<void> {
    if (!Number.isInteger(userId) || userId <= 0) {
      throw new BadRequestException('userId must be a positive integer');
    }
    const exists = await this.usersRepository.findOne({
      where: { id: userId, isActive: true, employmentStatus: 'active' },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
  }
}
