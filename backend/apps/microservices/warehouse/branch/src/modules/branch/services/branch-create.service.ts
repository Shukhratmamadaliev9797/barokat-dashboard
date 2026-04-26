import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { BranchResponseDto } from '../dto/branch-response.dto';
import { CreateBranchDto } from '../dto/create-branch.dto';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { Branch } from '../entities/branch.entity';
import { normalizeOptional } from '../helpers/branch-normalizer.helper';
import { toBranchResponse } from '../transformers/branch.transformer';
import { BranchBaseService } from './branch-base.service';
import { BranchInventoryService } from './branch-inventory.service';

@Injectable()
export class BranchCreateService extends BranchBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory)
    inventoryRepo: Repository<BranchInventory>,
    private readonly dataSource: DataSource,
    private readonly inventoryService: BranchInventoryService,
  ) {
    super(repo, inventoryRepo);
  }

  async create(dto: CreateBranchDto): Promise<BranchResponseDto> {
    const name = normalizeOptional(dto.name);
    if (!name) throw new BadRequestException('name is required');

    const addressLine1 = normalizeOptional(dto.addressLine1);
    if (!addressLine1)
      throw new BadRequestException('addressLine1 is required');

    const branchDocument =
      normalizeOptional(dto.branchDocument) ??
      (await this.generateNextCode(name));
    await this.assertUniqueActive(name, branchDocument);

    const saved = await this.dataSource.transaction(async (tx) => {
      const branchRepo = tx.getRepository(Branch);
      const createdBranch = await branchRepo.save(
        branchRepo.create({
          name,
          branchDocument,
          status: dto.status ?? 'active',
          phoneNumber: normalizeOptional(dto.phoneNumber),
          email: normalizeOptional(dto.email),
          addressLine1,
          city: normalizeOptional(dto.city),
          region: normalizeOptional(dto.region),
          notes: normalizeOptional(dto.notes),
        }),
      );
      const financialAccountId = await this.ensureBranchFinancialAccountId(
        tx,
        createdBranch.id,
      );
      await this.ensureBranchOpeningLedgerEntry(
        tx,
        createdBranch.id,
        financialAccountId,
      );
      return createdBranch;
    });

    if (dto.inventory && dto.inventory.length > 0) {
      await this.inventoryService.replaceInventory(saved.id, dto.inventory);
    }

    const counts = await this.inventoryCountsByBranch([saved.id]);
    return toBranchResponse(saved, counts.get(saved.id) ?? 0);
  }

  private async ensureBranchFinancialAccountId(
    tx: DataSource['manager'],
    branchId: number,
  ): Promise<number> {
    const inserted = await tx.query<Array<{ id: number | string }>>(
      `
      INSERT INTO financial_account
        (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
      VALUES
        ('branch', $1, 'Auto-created for branch akt-sverka', true, NOW(), NOW())
      ON CONFLICT DO NOTHING
      RETURNING id
      `,
      [branchId],
    );
    const insertedId = Number(inserted[0]?.id ?? 0);
    if (insertedId > 0) return insertedId;

    const existing = await tx.query<Array<{ id: number | string }>>(
      `
      SELECT id
      FROM financial_account
      WHERE owner_type = 'branch'
        AND owner_id = $1
        AND "isActive" = true
      ORDER BY id DESC
      LIMIT 1
      `,
      [branchId],
    );
    const existingId = Number(existing[0]?.id ?? 0);
    if (existingId > 0) return existingId;
    throw new BadRequestException(
      'Fillial uchun financial_account yaratib bo‘lmadi',
    );
  }

  private async ensureBranchOpeningLedgerEntry(
    tx: DataSource['manager'],
    branchId: number,
    financialAccountId: number,
  ): Promise<void> {
    const alreadyExists = await tx.query<Array<{ id: number | string }>>(
      `
      SELECT id
      FROM financial_transaction
      WHERE financial_account_id = $1
        AND type = 'ADJUSTMENT'
        AND direction = 'DEBIT'
        AND amount = '0.00'::numeric
        AND currency = 'UZS'
        AND reference_type IS NULL
        AND reference_id = $2
        AND "isActive" = true
      ORDER BY id DESC
      LIMIT 1
      `,
      [financialAccountId, branchId],
    );
    if (alreadyExists.length > 0) return;

    await tx.query(
      `
      INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
         "isActive", "createdAt", "updatedAt")
      VALUES
        ($1, 'ADJUSTMENT', 'DEBIT', '0.00', 'UZS', '1.0000', '0.00',
         NULL, $2, NULL, $2, NOW(), 'Branch account opened',
         true, NOW(), NOW())
      `,
      [financialAccountId, branchId],
    );
  }
}
