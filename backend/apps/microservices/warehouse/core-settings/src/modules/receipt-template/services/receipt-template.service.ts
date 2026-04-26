import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { ReceiptTemplateResponseDto } from '../dto/receipt-template-response.dto';
import { UpdateReceiptTemplateDto } from '../dto/update-receipt-template.dto';
import { findOrCreateReceiptTemplateRow } from './receipt-template/receipt-template-row.helper';
import { ensureReceiptTemplateTable } from './receipt-template/receipt-template-table.helper';
import { ReceiptTemplateRow } from './receipt-template/receipt-template.types';
import { updateReceiptTemplateRow } from './receipt-template/receipt-template-update.helper';
import { toReceiptTemplateResponse } from './receipt-template/receipt-template.utils';

@Injectable()
export class ReceiptTemplateService {
  private readonly tableState = { ensured: false };

  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async getTemplate(warehouseId: number): Promise<ReceiptTemplateResponseDto> {
    await this.ensureTable();
    const row = await this.findOrCreateRow(warehouseId);
    return this.toResponse(row, warehouseId);
  }

  async updateTemplate(
    warehouseId: number,
    dto: UpdateReceiptTemplateDto,
  ): Promise<ReceiptTemplateResponseDto> {
    await this.ensureTable();
    const current = await this.findOrCreateRow(warehouseId);
    const row = await updateReceiptTemplateRow({
      dataSource: this.dataSource,
      warehouseId,
      dto,
      current,
    });
    return this.toResponse(row, warehouseId);
  }

  private async ensureTable(): Promise<void> {
    await ensureReceiptTemplateTable(this.dataSource, this.tableState);
  }

  private async findOrCreateRow(
    warehouseId: number,
  ): Promise<ReceiptTemplateRow> {
    return findOrCreateReceiptTemplateRow(this.dataSource, warehouseId);
  }

  private toResponse(
    row: ReceiptTemplateRow,
    warehouseId: number,
  ): ReceiptTemplateResponseDto {
    return toReceiptTemplateResponse(row, warehouseId);
  }
}
