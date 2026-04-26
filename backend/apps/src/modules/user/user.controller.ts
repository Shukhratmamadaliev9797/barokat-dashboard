// user.controller.ts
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
} from '@nestjs/common';
import { ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import * as paginationUtil from '@common/utils/pagination.util';
import { AuthService } from '@app/modules/auth/services/auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from '@contracts/index';
import { UserService } from './services/user.service';
import { toUserResponse } from '@common/transformers/user-response.transformer';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';

@ApiTags('Users')
@Controller('api/users')
export class UserController {
  constructor(
    private readonly usersService: UserService,
    private readonly authService: AuthService,
  ) {}
  @Post()
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ModulePermissions({ module: 'users', action: 'create' })
  async create(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    const tokens = await this.authService.login(user);
    return { user: toUserResponse(user), auth: tokens };
  }
  @Get()
  @ApiResponse({ status: 200, description: 'All users paginated with filters' })
  @ModulePermissions({ module: 'users', action: 'read' })
  async findAll(
    @Query() query: PaginationQueryDto,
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

  @Delete(':id')
  @ApiResponse({ status: 204, description: 'User deleted successfully' })
  @ModulePermissions({ module: 'users', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.usersService.remove(id);
  }
}


