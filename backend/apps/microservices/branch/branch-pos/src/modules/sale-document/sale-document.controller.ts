import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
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
import { ReplaceSaleDocumentLinesDto } from './dto/replace-sale-document-lines.dto';
import { SaleDocumentQueryDto } from './dto/sale-document-query.dto';
import {
  SaleDocumentListResponseDto,
  SaleDocumentResponseDto,
} from './dto/sale-document-response.dto';
import { UpdateSaleDocumentDto } from './dto/update-sale-document.dto';
import { SaleDocumentService } from './services/sale-document.service';
import { BranchUserContextService } from './services/branch-user-context.service';
import {
  toSaleDocumentListItem,
  toSaleDocumentResponse,
} from './transformers/sale-document.transformer';

@ApiTags('Sale Documents')
@ApiBearerAuth('access-token')
@Controller('api/branch-sale-documents')
export class SaleDocumentController {
  constructor(
    private readonly service: SaleDocumentService,
    private readonly branchUserContext: BranchUserContextService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List POS sale documents (P2 backend foundation)' })
  @ApiOkResponse({ type: SaleDocumentListResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'read' })
  async findAll(
    @Query() query: SaleDocumentQueryDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentListResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(
      req.user?.id,
    );
    const page = await this.service.findAll(query, branchId);
    return {
      count: page.count,
      results: page.results.map((doc) => toSaleDocumentListItem(doc, page.lineCounts.get(doc.id) ?? 0)),
      totalPages: page.totalPages,
      page: page.page,
      limit: page.limit,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get sale document detail' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(
      req.user?.id,
    );
    return toSaleDocumentResponse(await this.service.findOne(id, branchId));
  }

  @Post()
  @ApiOperation({ summary: 'Create sale document draft (P2 backend foundation)' })
  @ApiBody({ type: CreateSaleDocumentDto })
  @ApiOkResponse({ type: SaleDocumentResponseDto })
  @ModulePermissions({ module: 'sale-documents', action: 'create' })
  async create(
    @Body() dto: CreateSaleDocumentDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(
      req.user?.id,
    );
    return toSaleDocumentResponse(
      await this.service.create({ ...dto, warehouseId: branchId }),
    );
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
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(
      req.user?.id,
    );
    await this.service.findOne(id, branchId);
    return toSaleDocumentResponse(
      await this.service.update(id, { ...dto, warehouseId: branchId }),
    );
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
    @Req() req: { user?: { id?: number | string } },
  ): Promise<SaleDocumentResponseDto> {
    const branchId = await this.branchUserContext.resolveCurrentBranchId(
      req.user?.id,
    );
    await this.service.findOne(id, branchId);
    return toSaleDocumentResponse(await this.service.replaceLines(id, dto.lines));
  }

}
