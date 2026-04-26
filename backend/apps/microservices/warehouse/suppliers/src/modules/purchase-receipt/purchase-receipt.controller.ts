import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreatePurchaseReceiptDto } from './dto/create-purchase-receipt.dto';
import { UpdatePurchaseReceiptDto } from './dto/update-purchase-receipt.dto';
import { PurchaseReceiptQueryDto } from './dto/purchase-receipt-query.dto';
import { PurchaseReceiptResponseDto } from './dto/purchase-receipt-response.dto';
import { PurchaseReceiptListResponseDto } from './dto/purchase-receipt-list-response.dto';
import { PurchaseReceiptEditCheckResponseDto } from './dto/purchase-receipt-edit-check-response.dto';
import { PurchaseReceiptDeleteCheckResponseDto } from './dto/purchase-receipt-delete-check-response.dto';
import { PurchaseReceiptService } from './services/purchase-receipt.service';
import { PurchaseReceiptConfirmService } from './services/purchase-receipt-confirm.service';
import { toPurchaseReceiptResponse } from './transformers/purchase-receipt.transformer';

@ApiTags('Purchase Receipts')
@Controller([
  'api/purchase-receipts',
  'api/receiving-documents',
  'api/purchase-receipts',
])
export class PurchaseReceiptController {
  constructor(
    private readonly service: PurchaseReceiptService,
    private readonly confirmService: PurchaseReceiptConfirmService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Paginated list of receiving documents with optional filters' })
  @ApiResponse({ status: 200, type: PurchaseReceiptListResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'read' })
  findAll(@Query() query: PurchaseReceiptQueryDto): Promise<PurchaseReceiptListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Full receiving document with all lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'read' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PurchaseReceiptResponseDto> {
    return toPurchaseReceiptResponse(await this.service.findOne(id));
  }

  @Get(':id/edit-check')
  @ApiOperation({ summary: 'Check whether receiving document can be edited' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: PurchaseReceiptEditCheckResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'read' })
  editCheck(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PurchaseReceiptEditCheckResponseDto> {
    return this.service.getEditCheck(id);
  }

  @Get(':id/delete-check')
  @ApiOperation({ summary: 'Check whether receiving document can be hard-deleted' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: PurchaseReceiptDeleteCheckResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'read' })
  deleteCheck(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PurchaseReceiptDeleteCheckResponseDto> {
    return this.service.getDeleteCheck(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create and confirm a new receiving document' })
  @ApiBody({ type: CreatePurchaseReceiptDto })
  @ApiResponse({ status: 201, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'create' })
  async create(
    @Body() dto: CreatePurchaseReceiptDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<PurchaseReceiptResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    const created = await this.service.create(dto);
    const confirmed = await this.confirmService.confirm(created.id, userId);
    return toPurchaseReceiptResponse(confirmed);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a receiving document (only if editable by business rules)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdatePurchaseReceiptDto })
  @ApiResponse({ status: 200, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePurchaseReceiptDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<PurchaseReceiptResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toPurchaseReceiptResponse(await this.service.update(id, dto, userId));
  }

  @Post(':id/confirm')
  @ApiOperation({ summary: 'Confirm receipt: creates inventory_batch rows' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'confirm' })
  async confirm(
    @Param('id', ParseIntPipe) id: number,
    // TODO: replace with a proper @CurrentUser() decorator when available
    @Req() req: { user?: { id?: number | string } },
  ): Promise<PurchaseReceiptResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toPurchaseReceiptResponse(await this.confirmService.confirm(id, userId));
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel a receiving document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'cancel' })
  async cancel(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<PurchaseReceiptResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toPurchaseReceiptResponse(await this.confirmService.cancel(id, userId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hard-delete a receiving document (if no downstream links exist)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'purchase-receipts', action: 'delete' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<void> {
    const userId = String(req.user?.id ?? 'system');
    await this.service.remove(id, userId);
  }
}
