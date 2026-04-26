import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreateSaleDocumentDto } from './dto/create-sale-document.dto';
import {
  ArchiveSaleDocumentDto,
  ReturnArchivedSaleDocumentDto,
  UnarchiveSaleDocumentDto,
} from './dto/archive-sale-document.dto';
import { ReplaceSaleDocumentLinesDto } from './dto/replace-sale-document-lines.dto';
import { SaleDocumentResponseDto } from './dto/sale-document-response.dto';
import { UpdateSaleDocumentDto } from './dto/update-sale-document.dto';
import { SaleDocumentService } from './services/sale-document.service';
import { toSaleDocumentResponse } from './transformers/sale-document.transformer';

@ApiTags('Sale Documents')
@ApiBearerAuth('access-token')
@Controller('api/sale-documents')
export class SaleDocumentCommandController {
  constructor(private readonly service: SaleDocumentService) {}

  @Post()
  @ApiOperation({
    summary: 'Create sale document draft (P2 backend foundation)',
  })
  @ApiBody({ type: CreateSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'create' })
  async create(
    @Body() dto: CreateSaleDocumentDto,
  ): Promise<SaleDocumentResponseDto> {
    return toSaleDocumentResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update sale document draft header/lines/payments' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSaleDocumentDto,
  ): Promise<SaleDocumentResponseDto> {
    return toSaleDocumentResponse(await this.service.update(id, dto));
  }

  @Patch(':id/lines')
  @ApiOperation({ summary: 'Replace sale document draft lines only' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ReplaceSaleDocumentLinesDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'update' })
  async replaceLines(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReplaceSaleDocumentLinesDto,
  ): Promise<SaleDocumentResponseDto> {
    return toSaleDocumentResponse(
      await this.service.replaceLines(id, dto.lines),
    );
  }

  @Post(':id/confirm')
  @ApiOperation({
    summary: 'Confirm sale document (FIFO stock + ledger posting)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'confirm' })
  async confirm(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(await this.service.confirm(id, userId));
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
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(
      await this.service.archive(id, dto.note ?? '', userId),
    );
  }

  @Post(':id/unarchive')
  @ApiOperation({
    summary: 'Reopen archived sale and optionally refresh prices',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UnarchiveSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'update' })
  async unarchive(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UnarchiveSaleDocumentDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(
      await this.service.unarchive(id, dto.refreshPrices ?? true, userId),
    );
  }

  @Post(':id/archive-return')
  @ApiOperation({
    summary: 'Return archived reserved stock back to inventory and close draft',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ReturnArchivedSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'cancel' })
  async returnArchived(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReturnArchivedSaleDocumentDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toSaleDocumentResponse(
      await this.service.returnArchived(id, dto.note, userId),
    );
  }
}
