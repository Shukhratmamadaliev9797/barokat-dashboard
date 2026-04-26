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
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { CreatePurchaseReceiptDto } from './dto/create-purchase-receipt.dto';
import { UpdatePurchaseReceiptDto } from './dto/update-purchase-receipt.dto';
import { PurchaseReceiptQueryDto } from './dto/purchase-receipt-query.dto';
import { PurchaseReceiptResponseDto } from './dto/purchase-receipt-response.dto';
import { PurchaseReceiptListResponseDto } from './dto/purchase-receipt-list-response.dto';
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
  @ApiOperation({
    summary: 'Paginated list of receiving documents with optional filters',
  })
  @ApiResponse({ status: 200, type: PurchaseReceiptListResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'read' })
  findAll(
    @Query() query: PurchaseReceiptQueryDto,
  ): Promise<PurchaseReceiptListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Full receiving document with all lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PurchaseReceiptResponseDto> {
    return toPurchaseReceiptResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({
    summary: 'Create a new receiving document in confirmed status',
  })
  @ApiBody({ type: CreatePurchaseReceiptDto })
  @ApiResponse({ status: 201, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'create' })
  async create(
    @Body() dto: CreatePurchaseReceiptDto,
  ): Promise<PurchaseReceiptResponseDto> {
    return toPurchaseReceiptResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({
    summary:
      'Update a confirmed receiving document (replaces lines if provided)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdatePurchaseReceiptDto })
  @ApiResponse({ status: 200, type: PurchaseReceiptResponseDto })
  @ModulePermissions({ module: 'purchase-receipts', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePurchaseReceiptDto,
  ): Promise<PurchaseReceiptResponseDto> {
    return toPurchaseReceiptResponse(await this.service.update(id, dto));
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
    return toPurchaseReceiptResponse(
      await this.confirmService.confirm(id, userId),
    );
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
    return toPurchaseReceiptResponse(
      await this.confirmService.cancel(id, userId),
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft-delete a receiving document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'purchase-receipts', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
