import { Injectable } from '@nestjs/common';
import { CreateSaleDocumentDto, type CreateSaleDocumentLineDto } from '../dto/create-sale-document.dto';
import { SaleDocumentQueryDto } from '../dto/sale-document-query.dto';
import { UpdateSaleDocumentDto } from '../dto/update-sale-document.dto';
import { SaleDocument } from '../entities/sale-document.entity';
import { SaleDocumentDraftService } from './sale-document-draft.service';
import { SaleDocumentQueryService } from './sale-document-query.service';
import { SaleDocumentWorkflowService } from './sale-document-workflow.service';

@Injectable()
export class SaleDocumentService {
  constructor(
    private readonly queryService: SaleDocumentQueryService,
    private readonly draftService: SaleDocumentDraftService,
    private readonly workflowService: SaleDocumentWorkflowService,
  ) {}

  findAll(query: SaleDocumentQueryDto, warehouseId?: number) {
    return this.queryService.findAll(query, warehouseId);
  }

  findOne(id: number, warehouseId?: number): Promise<SaleDocument> {
    return this.queryService.findOne(id, warehouseId);
  }

  create(dto: CreateSaleDocumentDto): Promise<SaleDocument> {
    return this.draftService.create(dto);
  }

  update(id: number, dto: UpdateSaleDocumentDto): Promise<SaleDocument> {
    return this.draftService.update(id, dto);
  }

  replaceLines(id: number, lines: CreateSaleDocumentLineDto[]): Promise<SaleDocument> {
    return this.draftService.replaceLines(id, lines);
  }

  confirm(id: number, userId = 'system'): Promise<SaleDocument> {
    return this.workflowService.confirm(id, userId);
  }

  cancel(id: number, userId = 'system'): Promise<SaleDocument> {
    return this.workflowService.cancel(id, userId);
  }

  archive(id: number, note: string, userId = 'system'): Promise<SaleDocument> {
    return this.workflowService.archive(id, note, userId);
  }

  unarchive(id: number, refreshPrices: boolean, userId = 'system'): Promise<SaleDocument> {
    return this.workflowService.unarchive(id, refreshPrices, userId);
  }

  returnArchived(id: number, note: string | undefined, userId = 'system'): Promise<SaleDocument> {
    return this.workflowService.returnArchived(id, note, userId);
  }
}
