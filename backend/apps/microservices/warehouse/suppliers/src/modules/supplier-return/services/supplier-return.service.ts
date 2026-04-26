import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Supplier } from '../../supplier/entities/supplier.entity';
import { FinancialAccountService } from '../../financial-account/services/financial-account.service';
import { FinancialTransactionService } from '../../financial-transaction/services/financial-transaction.service';
import { CreateSupplierReturnDto } from '../dto/create-supplier-return.dto';
import { UpdateSupplierReturnDto } from '../dto/update-supplier-return.dto';
import { SupplierReturnQueryDto } from '../dto/supplier-return-query.dto';
import { SupplierReturnListResponseDto } from '../dto/supplier-return-response.dto';
import { SupplierReturn } from '../entities/supplier-return.entity';
import { SupplierReturnLine } from '../entities/supplier-return-line.entity';
import { toSupplierReturnListItem } from '../transformers/supplier-return.transformer';
import { createSupplierReturnDoc } from './supplier-return-create.helper';
import { updateSupplierReturnDoc } from './supplier-return-update.helper';
import { removeSupplierReturnDoc } from './supplier-return-status-remove.helper';

@Injectable()
export class SupplierReturnService {
  constructor(
    @InjectRepository(SupplierReturn)
    private readonly repo: Repository<SupplierReturn>,
    @InjectRepository(SupplierReturnLine)
    private readonly lineRepo: Repository<SupplierReturnLine>,
    @InjectRepository(Supplier)
    private readonly supplierRepo: Repository<Supplier>,
    private readonly financialAccountService: FinancialAccountService,
    private readonly financialTransactionService: FinancialTransactionService,
  ) {}

  async findAll(
    query: SupplierReturnQueryDto,
  ): Promise<SupplierReturnListResponseDto> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
    const qb = this.repo.createQueryBuilder('d').where('d."isActive" = true');

    if (query.supplierId) {
      qb.andWhere('d.supplier_id = :supplierId', {
        supplierId: query.supplierId,
      });
    }
    if (query.status) {
      qb.andWhere('d.status = :status', { status: query.status });
    }

    qb.orderBy('d."createdAt"', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { data: items.map(toSupplierReturnListItem), total, page, limit };
  }

  async findOne(id: number): Promise<SupplierReturn> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Tovar qaytarish hujjati topilmadi');

    item.lines = await this.lineRepo.find({
      where: { supplierReturnId: id, isActive: true },
      order: { id: 'ASC' },
    });
    return item;
  }

  async create(dto: CreateSupplierReturnDto, actor = 'system'): Promise<SupplierReturn> {
    const id = await createSupplierReturnDoc({ dto, actor, deps: this.deps });
    return this.findOne(id);
  }

  async update(
    id: number,
    dto: UpdateSupplierReturnDto,
    userId = 'system',
  ): Promise<SupplierReturn> {
    const current = await this.findOne(id);
    await updateSupplierReturnDoc({ id, dto, userId, current, deps: this.deps });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const item = await this.findOne(id);
    await removeSupplierReturnDoc({ item, deps: this.deps });
  }

  private get deps() {
    return {
      repo: this.repo,
      lineRepo: this.lineRepo,
      supplierRepo: this.supplierRepo,
      financialAccountService: this.financialAccountService,
      financialTransactionService: this.financialTransactionService,
    };
  }
}
