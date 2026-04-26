import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { BranchWarehouseTransferQueryDto } from './dto/branch-warehouse-transfer-query.dto';
import { BranchWarehouseTransferResponseDto } from './dto/branch-warehouse-transfer-response.dto';
import { CancelBranchWarehouseTransferDto } from './dto/cancel-branch-warehouse-transfer.dto';
import { CreateBranchWarehouseTransferDto } from './dto/create-branch-warehouse-transfer.dto';
import { UpdateBranchWarehouseTransferDto } from './dto/update-branch-warehouse-transfer.dto';
import { BranchWarehouseTransferService } from './services/branch-warehouse-transfer.service';

@ApiTags('Branch Warehouse Transfers')
@ApiBearerAuth('access-token')
@Controller()
export class BranchWarehouseTransferController {
  constructor(private readonly service: BranchWarehouseTransferService) {}

  @Post('api/branches/:id/warehouse-transfers')
  @ApiOperation({
    summary: 'Create warehouse-only transfer document to branch',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CreateBranchWarehouseTransferDto })
  @ApiResponse({ status: 201, type: BranchWarehouseTransferResponseDto })
  @ModulePermissions({ module: 'branches', action: 'create' })
  create(
    @Param('id', ParseIntPipe) branchId: number,
    @Body() dto: CreateBranchWarehouseTransferDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BranchWarehouseTransferResponseDto> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.create(branchId, dto, actorUserId);
  }

  @Get('api/branches/:id/warehouse-transfers')
  @ApiOperation({ summary: 'List warehouse transfer documents by branch' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    type: BranchWarehouseTransferResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'branches', action: 'read' })
  findByBranch(
    @Param('id', ParseIntPipe) branchId: number,
    @Query() query: BranchWarehouseTransferQueryDto,
  ): Promise<BranchWarehouseTransferResponseDto[]> {
    return this.service.findByBranch(branchId, query);
  }

  @Get('api/warehouse-transfers/:id')
  @ApiOperation({ summary: 'Get warehouse transfer document by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchWarehouseTransferResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return this.service.findOne(id);
  }

  @Patch('api/warehouse-transfers/:id')
  @ApiOperation({
    summary:
      'Update transferred warehouse transfer document (hard override lines)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateBranchWarehouseTransferDto })
  @ApiResponse({ status: 200, type: BranchWarehouseTransferResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  updateTransferred(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBranchWarehouseTransferDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BranchWarehouseTransferResponseDto> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.updateTransferred(id, dto, actorUserId);
  }

  @Post('api/warehouse-transfers/:id/deliver')
  @ApiOperation({ summary: 'Mark warehouse transfer document as delivered' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchWarehouseTransferResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  deliver(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return this.service.deliver(id);
  }

  @Post('api/warehouse-transfers/:id/cancel')
  @ApiOperation({ summary: 'Cancel warehouse transfer document' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CancelBranchWarehouseTransferDto })
  @ApiResponse({ status: 200, type: BranchWarehouseTransferResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  cancel(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CancelBranchWarehouseTransferDto,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return this.service.cancel(id, dto);
  }

  @Delete('api/warehouse-transfers/:id')
  @ApiOperation({
    summary: 'Archive cancelled warehouse transfer document (soft delete)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: Object })
  @ModulePermissions({ module: 'branches', action: 'delete' })
  archive(@Param('id', ParseIntPipe) id: number): Promise<{ ok: true }> {
    return this.service.archive(id);
  }
}
