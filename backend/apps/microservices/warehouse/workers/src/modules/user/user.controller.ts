// user.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Put,
} from '@nestjs/common';
import { ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import * as paginationUtil from '@common/utils/pagination.util';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from '@contracts/index';
import { UserService } from './services/user.service';
import { toUserResponse } from '@common/transformers/user-response.transformer';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { UserAuthSigningService } from './services/user-auth-signing.service';
import { UserListQueryDto } from './dto/user-list-query.dto';
import { UserBranchService } from './services/user-branch.service';
import { AssignUserBranchDto } from './dto/assign-user-branch.dto';
import { UserBranchResponseDto } from './dto/user-branch-response.dto';
import { EmployeeActionLogService } from '@common/modules/activity-log/services/employee-action-log.service';
import type { UserHardDeleteCheckResponse } from './services/user-delete.service';

@ApiTags('Users')
@Controller('api/users')
export class UserController {
  constructor(
    private readonly usersService: UserService,
    private readonly authSigningService: UserAuthSigningService,
    private readonly userBranchService: UserBranchService,
    private readonly actionLogs: EmployeeActionLogService,
  ) {}
  @Post()
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ModulePermissions({ module: 'users', action: 'create' })
  async create(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    const tokens = await this.authSigningService.signTokens(user);
    return { user: toUserResponse(user), auth: tokens };
  }
  @Get()
  @ApiResponse({ status: 200, description: 'All users paginated with filters' })
  @ModulePermissions({ module: 'users', action: 'read' })
  async findAll(
    @Query() query: UserListQueryDto,
  ): Promise<paginationUtil.PaginationResult<UserResponseDto>> {
    const page = await this.usersService.findAll(query);
    return {
      ...page,
      results: page.results.map((user) => toUserResponse(user)),
    };
  }
  @Get(':id')
  @ApiParam({ name: 'id', required: true })
  @ApiResponse({ status: 200, description: 'User found' })
  @ModulePermissions({ module: 'users', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto | null> {
    const user = await this.usersService.findOne(id);
    return user ? toUserResponse(user) : null;
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ModulePermissions({ module: 'users', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: UpdateUserDto,
  ) {
    const user = await this.usersService.update(id, updateData);
    return toUserResponse(user);
  }

  @Get(':id/hard-delete-check')
  @ApiParam({ name: 'id', required: true })
  @ApiResponse({ status: 200, description: 'Hard delete pre-check result' })
  @ModulePermissions({ module: 'users', action: 'read' })
  hardDeleteCheck(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserHardDeleteCheckResponse> {
    return this.usersService.hardDeleteCheck(id);
  }

  @Delete(':id')
  @ApiResponse({ status: 204, description: 'User deleted successfully' })
  @ModulePermissions({ module: 'users', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.usersService.remove(id);
  }

  @Get(':id/branches')
  @ApiResponse({
    status: 200,
    description: 'List user branch assignments',
    type: UserBranchResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'users', action: 'read' })
  async listBranches(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserBranchResponseDto[]> {
    return this.userBranchService.listByUser(id);
  }

  @Put(':id/branches')
  @ApiBody({ type: AssignUserBranchDto })
  @ApiResponse({
    status: 200,
    description: 'Assign branch to user (optionally as primary)',
    type: UserBranchResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'users', action: 'update' })
  async assignBranch(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AssignUserBranchDto,
  ): Promise<UserBranchResponseDto[]> {
    return this.userBranchService.assign(id, dto);
  }

  @Delete(':id/branches/:branchId')
  @HttpCode(204)
  @ApiResponse({
    status: 204,
    description: 'Remove user branch assignment',
  })
  @ModulePermissions({ module: 'users', action: 'update' })
  async removeBranch(
    @Param('id', ParseIntPipe) id: number,
    @Param('branchId', ParseIntPipe) branchId: number,
  ): Promise<void> {
    await this.userBranchService.remove(id, branchId);
  }

  @Get(':id/activity')
  @ApiResponse({
    status: 200,
    description: 'List user activity logs',
  })
  @ModulePermissions({ module: 'users', action: 'read' })
  async listActivity(
    @Param('id', ParseIntPipe) id: number,
    @Query('limit') limitRaw?: string,
    @Query('offset') offsetRaw?: string,
    @Query('module') module?: string,
    @Query('action') action?: string,
    @Query('entityType') entityType?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    const parsedLimit = Number(limitRaw);
    const parsedOffset = Number(offsetRaw);
    return this.actionLogs.listByActor(id, {
      limit: Number.isFinite(parsedLimit) ? parsedLimit : undefined,
      offset: Number.isFinite(parsedOffset) ? parsedOffset : undefined,
      module,
      action,
      entityType,
      from,
      to,
    });
  }
}
