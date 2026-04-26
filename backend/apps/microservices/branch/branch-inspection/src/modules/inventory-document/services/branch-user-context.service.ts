import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserBranch } from '@common/entities/user-branch.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BranchUserContextService {
  constructor(
    @InjectRepository(UserBranch)
    private readonly userBranchRepo: Repository<UserBranch>,
  ) {}

  async resolveCurrentBranchId(userIdRaw: number | string | undefined): Promise<number> {
    const userId = Number(userIdRaw ?? 0);
    if (!Number.isInteger(userId) || userId <= 0) {
      throw new ForbiddenException("Foydalanuvchi aniqlanmadi");
    }

    const assignments = await this.userBranchRepo.find({
      where: { userId, isActive: true },
      order: { isPrimary: 'DESC', id: 'ASC' },
    });

    const branchId = Number(assignments[0]?.branchId ?? 0);
    if (!Number.isInteger(branchId) || branchId <= 0) {
      throw new ForbiddenException("Sizga biriktirilgan fillial topilmadi");
    }

    return branchId;
  }
}
