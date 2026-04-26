import { Injectable } from '@nestjs/common';
import { BranchWarehouseTransferQueryDto } from '../dto/branch-warehouse-transfer-query.dto';
import { BranchWarehouseTransferResponseDto } from '../dto/branch-warehouse-transfer-response.dto';
import { toBranchWarehouseTransferResponse } from '../transformers/branch-warehouse-transfer.transformer';
import { BranchWarehouseTransferBaseService } from './branch-warehouse-transfer-base.service';

@Injectable()
export class BranchWarehouseTransferQueryService extends BranchWarehouseTransferBaseService {
  async findByBranch(
    branchId: number,
    query: BranchWarehouseTransferQueryDto,
  ): Promise<BranchWarehouseTransferResponseDto[]> {
    const qb = this.transferRepo
      .createQueryBuilder('doc')
      .where('doc.branchId = :branchId', { branchId })
      .andWhere('doc.isActive = true')
      .orderBy('doc.createdAtWorkflow', 'DESC')
      .addOrderBy('doc.id', 'DESC');

    if (query.status) {
      qb.andWhere('doc.status = :status', { status: query.status });
    }

    const rows = await qb.getMany();
    if (rows.length === 0) return [];

    const ids = rows.map((row) => row.id);
    const lines = await this.lineRepo
      .createQueryBuilder('line')
      .where('line.transferId IN (:...ids)', { ids })
      .andWhere('line.isActive = true')
      .orderBy('line.transferId', 'ASC')
      .addOrderBy('line.id', 'ASC')
      .getMany();

    const lineMap = new Map<number, typeof lines>();
    for (const line of lines) {
      const group = lineMap.get(line.transferId) ?? [];
      group.push(line);
      lineMap.set(line.transferId, group);
    }

    return rows.map((row) =>
      toBranchWarehouseTransferResponse(row, lineMap.get(row.id) ?? []),
    );
  }

  async findOne(id: number): Promise<BranchWarehouseTransferResponseDto> {
    const row = await this.findTransferOrFail(id);
    const lines = await this.findLines(row.id);
    return toBranchWarehouseTransferResponse(row, lines);
  }
}
