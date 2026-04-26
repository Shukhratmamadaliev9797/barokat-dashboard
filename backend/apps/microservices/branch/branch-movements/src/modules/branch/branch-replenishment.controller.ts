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
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { ApproveBranchReplenishmentRequestDto } from './dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentQueryDto } from './dto/branch-replenishment-query.dto';
import { BranchReplenishmentRequestResponseDto } from './dto/branch-replenishment-response.dto';
import { CreateBranchReplenishmentRequestDto } from './dto/create-branch-replenishment-request.dto';
import { FulfillBranchReplenishmentRequestDto } from './dto/fulfill-branch-replenishment-request.dto';
import { RejectBranchReplenishmentRequestDto } from './dto/reject-branch-replenishment-request.dto';
import { UpdateBranchReplenishmentRequestDto } from './dto/update-branch-replenishment-request.dto';
import { TransferProfitQueryDto } from './dto/transfer-profit-query.dto';
import { TransferProfitRowResponseDto } from './dto/transfer-profit-row-response.dto';
import { BranchReplenishmentService } from './services/branch-replenishment.service';

@ApiTags('Branch Replenishment Requests')
@ApiBearerAuth('access-token')
@Controller()
export class BranchReplenishmentController {
  constructor(private readonly service: BranchReplenishmentService) {}

  @Post('api/branches/:id/replenishment-requests')
  @ApiOperation({ summary: 'Create branch replenishment request in submitted status' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CreateBranchReplenishmentRequestDto })
  @ApiResponse({ status: 201, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'create' })
  create(
    @Param('id', ParseIntPipe) branchId: number,
    @Body() dto: CreateBranchReplenishmentRequestDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.create(branchId, dto, actorUserId);
  }

  @Get('api/branches/:id/replenishment-requests')
  @ApiOperation({ summary: 'List branch replenishment requests' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'read' })
  findByBranch(
    @Param('id', ParseIntPipe) branchId: number,
    @Query() query: BranchReplenishmentQueryDto,
  ): Promise<BranchReplenishmentRequestResponseDto[]> {
    return this.service.findByBranch(branchId, query);
  }

  @Get('api/replenishment-requests/transfer-profit-snapshots')
  @ApiOperation({ summary: 'List transfer-profit report rows from snapshot table' })
  @ApiResponse({ status: 200, type: TransferProfitRowResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'read' })
  findTransferProfitSnapshots(
    @Query() query: TransferProfitQueryDto,
  ): Promise<TransferProfitRowResponseDto[]> {
    return this.service.findTransferProfitSnapshots(query);
  }

  @Get('api/replenishment-requests/:id')
  @ApiOperation({ summary: 'Get one replenishment request by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<BranchReplenishmentRequestResponseDto> {
    return this.service.findOne(id);
  }

  @Patch('api/replenishment-requests/:id')
  @ApiOperation({ summary: 'Update submitted replenishment request lines' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  updateSubmitted(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBranchReplenishmentRequestDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.updateSubmitted(id, dto, actorUserId);
  }

  @Post('api/replenishment-requests/:id/submit')
  @ApiOperation({ summary: 'Submit replenishment request (idempotent for submitted)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  submit(@Param('id', ParseIntPipe) id: number): Promise<BranchReplenishmentRequestResponseDto> {
    return this.service.submit(id);
  }

  @Post('api/replenishment-requests/:id/approve')
  @ApiOperation({ summary: 'Approve submitted replenishment request' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: ApproveBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'confirm' })
  approve(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ApproveBranchReplenishmentRequestDto,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.approve(id, dto, actorUserId);
  }

  @Post('api/replenishment-requests/:id/reject')
  @ApiOperation({ summary: 'Reject submitted replenishment request' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RejectBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  reject(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.service.reject(id, dto);
  }

  @Post('api/replenishment-requests/:id/cancel')
  @ApiOperation({ summary: 'Cancel approved replenishment request with reverse' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RejectBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  cancel(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.service.cancel(id, dto);
  }

  @Post('api/replenishment-requests/:id/delivered')
  @ApiOperation({
    summary: 'Mark approved request as delivered and increase branch inventory quantities',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: FulfillBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'confirm' })
  deliver(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.service.deliver(id, dto);
  }

  @Delete('api/replenishment-requests/:id')
  @ApiOperation({ summary: 'Archive replenishment request (soft delete)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: Object })
  @ModulePermissions({ module: 'branches', action: 'delete' })
  archive(@Param('id', ParseIntPipe) id: number): Promise<{ ok: true }> {
    return this.service.archive(id);
  }
}
