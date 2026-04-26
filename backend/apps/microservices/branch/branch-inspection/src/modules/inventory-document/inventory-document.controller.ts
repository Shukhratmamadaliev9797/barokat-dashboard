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
import { BranchUserContextService } from './services/branch-user-context.service';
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

@ApiTags('Branch Inventory Documents')
@Controller('api/branch/inventory-documents')
export class InventoryDocumentController {
  constructor(
    private readonly service: InventoryDocumentService,
    private readonly confirmService: InventoryDocumentConfirmService,
    private readonly branchContext: BranchUserContextService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Paginated list of branch inventory documents' })
  @ApiResponse({ status: 200, type: InventoryDocumentListResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async findAll(
    @Query() query: InventoryDocumentQueryDto,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentListResponseDto> {
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return this.service.findAll(query, branchId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Full branch inventory document with all lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return toInventoryDocumentResponse(await this.service.findOne(id, branchId));
  }

  @Post()
  @ApiOperation({ summary: 'Create branch inventory document (in-progress)' })
  @ApiBody({ type: CreateInventoryDocumentDto })
  @ApiResponse({ status: 201, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  async create(
    @Body() dto: CreateInventoryDocumentDto,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return toInventoryDocumentResponse(
      await this.service.create(dto, req.user, branchId),
    );
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update branch inventory in-progress lines and metadata' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateInventoryDocumentDto })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInventoryDocumentDto,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return toInventoryDocumentResponse(await this.service.update(id, dto, branchId));
  }

  @Post(':id/start')
  @ApiOperation({ summary: 'Legacy start endpoint for branch inventory document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  async start(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return toInventoryDocumentResponse(await this.service.start(id, userId, branchId));
  }

  @Get(':id/live-state')
  @ApiOperation({ summary: 'Get branch snapshot + delta live state for in-progress inventory' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentLiveStateResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async getLiveState(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentLiveStateResponseDto> {
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return this.service.getLiveState(id, branchId);
  }

  @Get(':id/movements')
  @ApiOperation({ summary: 'Get branch inventory document movement history' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentMovementsResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async getMovements(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentMovementsResponseDto> {
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return this.service.getMovements(id, branchId);
  }

  @Post(':id/confirm')
  @ApiOperation({
    summary:
      'Confirm branch inventory document with final recheck (force=true to reconfirm after changes)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ConfirmInventoryDocumentDto })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  async confirm(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ConfirmInventoryDocumentDto,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return toInventoryDocumentResponse(
      await this.confirmService.confirm(id, userId, dto, branchId),
    );
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel branch in-progress inventory document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: InventoryDocumentResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  async cancel(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthRequest,
  ): Promise<InventoryDocumentResponseDto> {
    const userId = String(req.user?.id ?? 'system');
    const branchId = await this.branchContext.resolveCurrentBranchId(req.user?.id);
    return toInventoryDocumentResponse(await this.service.cancel(id, userId, branchId));
  }
}
