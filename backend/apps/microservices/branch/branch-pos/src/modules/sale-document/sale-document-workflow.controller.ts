import { Body, Controller, Param, ParseIntPipe, Post, Req } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import {
  ArchiveSaleDocumentDto,
  ReturnArchivedSaleDocumentDto,
  UnarchiveSaleDocumentDto,
} from './dto/archive-sale-document.dto';
import { SaleDocumentResponseDto } from './dto/sale-document-response.dto';
import { BranchUserContextService } from './services/branch-user-context.service';
import { SaleDocumentService } from './services/sale-document.service';
import { toSaleDocumentResponse } from './transformers/sale-document.transformer';

@ApiTags('Sale Documents')
@ApiBearerAuth('access-token')
@Controller('api/branch-sale-documents')
export class SaleDocumentWorkflowController {
  constructor(
    private readonly service: SaleDocumentService,
    private readonly branchUserContext: BranchUserContextService,
  ) {}

  @Post(':id/confirm')
  @ApiOperation({ summary: 'Confirm sale document (FIFO stock + ledger posting)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'confirm' })
  async confirm(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    await this.service.findOne(id, branchId);
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(await this.service.confirm(id, userId));
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel confirmed sale document (inverse stock + ledger)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'cancel' })
  async cancel(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    await this.service.findOne(id, branchId);
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(await this.service.cancel(id, userId));
  }

  @Post(':id/archive')
  @ApiOperation({ summary: 'Archive draft sale and reserve stock immediately' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ArchiveSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'update' })
  async archive(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ArchiveSaleDocumentDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    await this.service.findOne(id, branchId);
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(await this.service.archive(id, dto.note ?? '', userId));
  }

  @Post(':id/unarchive')
  @ApiOperation({ summary: 'Reopen archived sale and optionally refresh prices' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UnarchiveSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'update' })
  async unarchive(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UnarchiveSaleDocumentDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    await this.service.findOne(id, branchId);
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(await this.service.unarchive(id, dto.refreshPrices ?? true, userId));
  }

  @Post(':id/archive-return')
  @ApiOperation({ summary: 'Return archived reserved stock back to inventory and close draft' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ReturnArchivedSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'cancel' })
  async returnArchived(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReturnArchivedSaleDocumentDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(req.user?.id);
    await this.service.findOne(id, branchId);
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(await this.service.returnArchived(id, dto.note, userId));
  }
}
