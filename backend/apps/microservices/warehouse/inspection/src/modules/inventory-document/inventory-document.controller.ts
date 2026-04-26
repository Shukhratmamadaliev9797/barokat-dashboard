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
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { InventoryDocumentService } from './services/inventory-document.service';
import { InventoryDocumentConfirmService } from './services/inventory-document-confirm.service';
import { CreateInventoryDocumentDto } from './dto/create-inventory-document.dto';
import { UpdateInventoryDocumentDto } from './dto/update-inventory-document.dto';
import { InventoryDocumentQueryDto } from './dto/inventory-document-query.dto';
import { InventoryDocumentListResponseDto } from './dto/inventory-document-list-response.dto';
import { InventoryDocumentResponseDto } from './dto/inventory-document-response.dto';
import { InventoryDocumentLiveStateResponseDto } from './dto/inventory-document-live-state-response.dto';
import { InventoryDocumentMovementsResponseDto } from './dto/inventory-document-movements-response.dto';
import { ConfirmInventoryDocumentDto } from './dto/confirm-inventory-document.dto';
import { toInventoryDocumentResponse } from './transformers/inventory-document.transformer';

type AuthRequest = {
  user?: {
    id?: number | string;
    username?: string;
    name?: string;
    surname?: string;
  };
};

@ApiTags('Inventory Documents')
@Controller('api/inventory-documents')
export class InventoryDocumentController {
  constructor(
    private readonly service: InventoryDocumentService,
    private readonly confirmService: InventoryDocumentConfirmService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Paginated list of inventory documents' })
  @ApiResponse({ status: 200, type: InventoryDocumentListResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'read' })
  findAll(
    @Query() query: InventoryDocumentQueryDto,
  ): Promise<InventoryDocumentListResponseDto> {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Full inventory document with all lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<InventoryDocumentResponseDto> {
    return toInventoryDocumentResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({
    summary: 'Create inventory document and start in-progress state',
  })
  @ApiBody({ type: CreateInventoryDocumentDto })
  @ApiResponse({ status: 201, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'create' })
  async create(
    @Body() dto: CreateInventoryDocumentDto,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    return toInventoryDocumentResponse(await this.service.create(dto, req.user));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update inventory in-progress lines and metadata' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateInventoryDocumentDto })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInventoryDocumentDto,
  ): Promise<InventoryDocumentResponseDto> {
    return toInventoryDocumentResponse(await this.service.update(id, dto));
  }

  @Post(':id/start')
  @ApiOperation({
    summary: 'Legacy start endpoint (returns current in-progress document)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'update' })
  async start(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toInventoryDocumentResponse(await this.service.start(id, userId));
  }

  @Get(':id/live-state')
  @ApiOperation({
    summary: 'Get snapshot + delta live state for in-progress inventory',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentLiveStateResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'read' })
  getLiveState(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<InventoryDocumentLiveStateResponseDto> {
    return this.service.getLiveState(id);
  }

  @Get(':id/movements')
  @ApiOperation({ summary: 'Get inventory document movements list' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentMovementsResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'read' })
  getMovements(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<InventoryDocumentMovementsResponseDto> {
    return this.service.getMovements(id);
  }

  @Post(':id/confirm')
  @ApiOperation({
    summary:
      'Confirm inventory document with final recheck (force=true to reconfirm after changes)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ConfirmInventoryDocumentDto })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'confirm' })
  async confirm(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ConfirmInventoryDocumentDto,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toInventoryDocumentResponse(
      await this.confirmService.confirm(id, userId, dto),
    );
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel inventory in-progress document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'inventory-documents', action: 'cancel' })
  async cancel(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    return toInventoryDocumentResponse(await this.service.cancel(id, userId));
  }
}
