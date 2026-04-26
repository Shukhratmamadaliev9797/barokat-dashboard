import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchResponseDto } from '../dto/branch-response.dto';
import { UpdateBranchDto } from '../dto/update-branch.dto';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { Branch } from '../entities/branch.entity';
import { normalizeOptional } from '../helpers/branch-normalizer.helper';
import { toBranchResponse } from '../transformers/branch.transformer';
import { BranchBaseService } from './branch-base.service';
import { BranchInventoryService } from './branch-inventory.service';

@Injectable()
export class BranchUpdateService extends BranchBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory)
    inventoryRepo: Repository<BranchInventory>,
    private readonly inventoryService: BranchInventoryService,
  ) {
    super(repo, inventoryRepo);
  }

  async update(id: number, dto: UpdateBranchDto): Promise<BranchResponseDto> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Branch not found');

    const nextName =
      dto.name !== undefined ? normalizeOptional(dto.name) : item.name;
    if (!nextName) throw new BadRequestException('name is required');

    const nextBranchDocument =
      dto.branchDocument !== undefined
        ? normalizeOptional(dto.branchDocument)
        : item.branchDocument;
    if (!nextBranchDocument)
      throw new BadRequestException('branchDocument is required');

    await this.assertUniqueActive(nextName, nextBranchDocument, id);

    item.name = nextName;
    item.branchDocument = nextBranchDocument;
    if (dto.status !== undefined) item.status = dto.status;
    if (dto.phoneNumber !== undefined)
      item.phoneNumber = normalizeOptional(dto.phoneNumber);
    if (dto.email !== undefined) item.email = normalizeOptional(dto.email);
    if (dto.addressLine1 !== undefined) {
      const addressLine1 = normalizeOptional(dto.addressLine1);
      if (!addressLine1)
        throw new BadRequestException('addressLine1 is required');
      item.addressLine1 = addressLine1;
    }
    if (dto.city !== undefined) item.city = normalizeOptional(dto.city);
    if (dto.region !== undefined) item.region = normalizeOptional(dto.region);
    if (dto.notes !== undefined) item.notes = normalizeOptional(dto.notes);

    await this.repo.save(item);

    if (dto.inventory !== undefined) {
      await this.inventoryService.replaceInventory(id, dto.inventory);
    }

    const counts = await this.inventoryCountsByBranch([id]);
    return toBranchResponse(item, counts.get(id) ?? 0);
  }
}
