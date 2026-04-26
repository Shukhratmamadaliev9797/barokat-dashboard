import {
  Body,
  Controller,
  Get,
  NotFoundException,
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
import { BranchReplenishmentQueryDto } from './dto/branch-replenishment-query.dto';
import { BranchReplenishmentRequestResponseDto } from './dto/branch-replenishment-response.dto';
import { CreateBranchReplenishmentRequestDto } from './dto/create-branch-replenishment-request.dto';
import { FulfillBranchReplenishmentRequestDto } from './dto/fulfill-branch-replenishment-request.dto';
import { RejectBranchReplenishmentRequestDto } from './dto/reject-branch-replenishment-request.dto';
import { BranchReplenishmentService } from './services/branch-replenishment.service';
import { BranchUserContextService } from './services/branch-user-context.service';

type RequestUser = {
  user?: {
    id?: number | string;
  };
};

@ApiTags('Branch User')
@ApiBearerAuth('access-token')
@Controller('api/branch')
export class BranchUserController {
  constructor(
    private readonly replenishmentService: BranchReplenishmentService,
    private readonly contextService: BranchUserContextService,
  ) {}

  @Get('replenishment-requests')
  @ApiOperation({ summary: 'List current branch replenishment requests' })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async listMyRequests(
    @Req() req: RequestUser,
    @Query() query: BranchReplenishmentQueryDto,
  ): Promise<BranchReplenishmentRequestResponseDto[]> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    return this.replenishmentService.findByBranch(branchId, query);
  }

  @Post('replenishment-requests')
  @ApiOperation({ summary: 'Create replenishment request for current branch' })
  @ApiBody({ type: CreateBranchReplenishmentRequestDto })
  @ApiResponse({ status: 201, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'create' })
  async createMyRequest(
    @Req() req: RequestUser,
    @Body() dto: CreateBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    const actorUserId = String(req.user?.id ?? 'system');
    return this.replenishmentService.create(branchId, dto, actorUserId);
  }

  @Get('replenishment-requests/:id')
  @ApiOperation({ summary: 'Get one replenishment request for current branch by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async getMyRequest(
    @Req() req: RequestUser,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    const item = await this.replenishmentService.findOne(id);
    if (item.branchId !== branchId) throw new NotFoundException('Replenishment request not found');
    return item;
  }

  @Post('replenishment-requests/:id/reject')
  @ApiOperation({ summary: 'Reject own replenishment request' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RejectBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'update' })
  async rejectMyRequest(
    @Req() req: RequestUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    const item = await this.replenishmentService.findOne(id);
    if (item.branchId !== branchId) throw new NotFoundException('Replenishment request not found');
    return this.replenishmentService.reject(id, dto);
  }

  @Post('replenishment-requests/:id/delivered')
  @ApiOperation({ summary: 'Mark own approved replenishment request as delivered' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: FulfillBranchReplenishmentRequestDto })
  @ApiResponse({ status: 200, type: BranchReplenishmentRequestResponseDto })
  @ModulePermissions({ module: 'branches', action: 'confirm' })
  async deliverMyRequest(
    @Req() req: RequestUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const branchId = await this.contextService.resolveCurrentBranchId(req.user?.id);
    const item = await this.replenishmentService.findOne(id);
    if (item.branchId !== branchId) throw new NotFoundException('Replenishment request not found');
    return this.replenishmentService.deliver(id, dto);
  }
}
