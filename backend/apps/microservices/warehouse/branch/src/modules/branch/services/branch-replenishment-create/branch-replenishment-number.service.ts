import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { buildNextBranchReplenishmentNumber } from '../../helpers/branch-replenishment-number.helper';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';

export async function allocateNextReplenishmentRequestNumber(
  requestRepo: Repository<BranchReplenishmentRequest>,
): Promise<string> {
  const year = new Date().getFullYear();
  const countThisYear = await requestRepo
    .createQueryBuilder('req')
    .where('EXTRACT(YEAR FROM req."createdAt") = :year', { year })
    .getCount();

  for (let offset = 0; offset < 10000; offset += 1) {
    const requestNumber = buildNextBranchReplenishmentNumber(
      year,
      countThisYear + offset,
    );
    const duplicate = await requestRepo.findOne({
      where: { requestNumber, isActive: true },
    });
    if (!duplicate) return requestNumber;
  }

  throw new BadRequestException(
    'Request number yaratib bo‘lmadi, qayta urinib ko‘ring',
  );
}
