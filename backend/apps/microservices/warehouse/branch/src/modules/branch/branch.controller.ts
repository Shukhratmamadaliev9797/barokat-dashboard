import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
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
import { ArchiveBranchQueryDto } from './dto/archive-branch-query.dto';
import { BranchArchiveCheckResponseDto } from './dto/branch-archive-check-response.dto';
import { BranchResponseDto } from './dto/branch-response.dto';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { BranchService } from './services/branch.service';

@ApiTags('Branches')
@ApiBearerAuth('access-token')
@Controller('api/branches')
export class BranchController {
  constructor(private readonly service: BranchService) {}

  @Get()
  @ApiOperation({ summary: 'List branches' })
  @ApiResponse({ status: 200, type: BranchResponseDto, isArray: true })
  @ModulePermissions({ module: 'branches', action: 'read' })
  findAll(): Promise<BranchResponseDto[]> {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get branch by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchResponseDto })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchResponseDto> {
    const item = await this.service.findOne(id);
    if (!item) throw new NotFoundException('Branch not found');
    return item;
  }

  @Get(':id/archive-check')
  @ApiOperation({ summary: 'Get archive pre-check summary for branch' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchArchiveCheckResponseDto })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'read' })
  getArchiveCheck(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BranchArchiveCheckResponseDto> {
    return this.service.getArchiveCheck(id);
  }

  @Get(':id/hard-delete-check')
  @ApiOperation({ summary: 'Get hard delete pre-check summary for branch' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200 })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'read' })
  hardDeleteCheck(@Param('id', ParseIntPipe) id: number): Promise<{
    canDelete: boolean;
    references: Array<{ table: string; column: string; count: number }>;
    reasons: string[];
  }> {
    return this.service.hardDeleteCheck(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create branch' })
  @ApiBody({ type: CreateBranchDto })
  @ApiResponse({ status: 201, type: BranchResponseDto })
  @ModulePermissions({ module: 'branches', action: 'create' })
  create(@Body() dto: CreateBranchDto): Promise<BranchResponseDto> {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update branch' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateBranchDto })
  @ApiResponse({ status: 200, type: BranchResponseDto })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'update' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBranchDto,
  ): Promise<BranchResponseDto> {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete branch' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    required: false,
    description: 'Use query params: ?force=true&reason=...',
  })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'delete' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
    @Query() query: ArchiveBranchQueryDto,
  ): Promise<void> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.remove(id, actorUserId, query);
  }

  @Delete(':id/hard-delete')
  @ApiOperation({
    summary: 'Hard delete branch (only when no linked data exists)',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({
    status: 400,
    description: "Branch can't be hard deleted due to linked data",
  })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  @ModulePermissions({ module: 'branches', action: 'delete' })
  hardDelete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.hardDelete(id);
  }

  @Patch(':id/restore')
  @ApiOperation({ summary: 'Restore archived branch' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BranchResponseDto })
  @ApiResponse({ status: 404, description: 'Archived branch not found' })
  @ModulePermissions({ module: 'branches', action: 'update' })
  restore(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: { user?: { id?: number | string } },
  ): Promise<BranchResponseDto> {
    const actorUserId = String(req.user?.id ?? 'system');
    return this.service.restore(id, actorUserId);
  }
}
