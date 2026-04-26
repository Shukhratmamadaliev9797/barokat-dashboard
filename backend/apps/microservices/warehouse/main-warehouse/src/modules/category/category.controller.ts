import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { CategoryResponseDto } from './dto/category-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryService } from './services/category.service';
import { toCategoryResponse } from './transformers/category.transformer';
import {
  CATEGORY_ITEM_TYPES,
  type CategoryItemType,
} from './entities/category.entity';

@ApiTags('Categories')
@ApiBearerAuth('access-token')
@Controller('api/categories')
export class CategoryController {
  constructor(private readonly service: CategoryService) {}
  private parseItemType(raw?: string): CategoryItemType | undefined {
    if (!raw) return undefined;
    const normalized = raw.trim().toLowerCase();
    return CATEGORY_ITEM_TYPES.includes(normalized as CategoryItemType)
      ? (normalized as CategoryItemType)
      : undefined;
  }

  @Post()
  @ApiBody({ type: CreateCategoryDto })
  @ApiResponse({ status: 201, type: CategoryResponseDto })
  @ApiConflictResponse({ description: 'Slug already exists' })
  @ApiBadRequestResponse({
    description: 'Nesting depth exceeded or invalid payload',
  })
  @ModulePermissions({ module: 'categories', action: 'create' })
  async create(@Body() dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    const category = await this.service.create(dto);
    return toCategoryResponse(category);
  }

  @Get()
  @ApiQuery({ name: 'itemType', required: false, enum: CATEGORY_ITEM_TYPES })
  @ApiResponse({ status: 200, type: CategoryResponseDto, isArray: true })
  @ModulePermissions({ module: 'categories', action: 'read' })
  async findAll(
    @Query('itemType') rawItemType?: string,
  ): Promise<CategoryResponseDto[]> {
    const itemType = this.parseItemType(rawItemType);
    const categories = await this.service.findAll(itemType);
    return categories.map((category) => toCategoryResponse(category));
  }

  @Get('public/home-visible')
  @Public()
  @ApiResponse({ status: 200, type: CategoryResponseDto, isArray: true })
  async findHomeVisiblePublic(): Promise<CategoryResponseDto[]> {
    const tree = await this.service.findAll();
    const allNodes: typeof tree = [];

    const walk = (nodes: typeof tree) => {
      for (const node of nodes) {
        allNodes.push(node);
        if (Array.isArray(node.children) && node.children.length > 0) {
          walk(node.children);
        }
      }
    };

    walk(tree);

    return allNodes
      .filter((category) => category.isHomeVisible === true)
      .map((category) => toCategoryResponse({ ...category, children: [] }));
  }

  @Get('parents')
  @ApiQuery({ name: 'itemType', required: false, enum: CATEGORY_ITEM_TYPES })
  @ApiResponse({ status: 200, type: CategoryResponseDto, isArray: true })
  @ModulePermissions({ module: 'categories', action: 'read' })
  async findParents(
    @Query('itemType') rawItemType?: string,
  ): Promise<CategoryResponseDto[]> {
    const itemType = this.parseItemType(rawItemType);
    const categories = await this.service.findParents(itemType);
    return categories.map((category) => toCategoryResponse(category));
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: CategoryResponseDto })
  @ApiNotFoundResponse({ description: 'Category not found' })
  @ModulePermissions({ module: 'categories', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CategoryResponseDto> {
    const category = await this.service.findOne(id);
    return toCategoryResponse(category);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateCategoryDto })
  @ApiResponse({ status: 200, type: CategoryResponseDto })
  @ApiNotFoundResponse({ description: 'Category not found' })
  @ApiConflictResponse({ description: 'Slug already exists' })
  @ModulePermissions({ module: 'categories', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    const category = await this.service.update(id, dto);
    return toCategoryResponse(category);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiNotFoundResponse({ description: 'Category not found' })
  @ApiBadRequestResponse({
    description: 'Category has active child categories',
  })
  @ModulePermissions({ module: 'categories', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }

  @Get(':id/hard-delete-check')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200 })
  @ApiNotFoundResponse({ description: 'Category not found' })
  @ModulePermissions({ module: 'categories', action: 'read' })
  async hardDeleteCheck(@Param('id', ParseIntPipe) id: number): Promise<{
    canDelete: boolean;
    hasActiveChildren: boolean;
    hasLinkedVariants: boolean;
    linkedVariantsCount: number;
    reasons: string[];
  }> {
    return this.service.hardDeleteCheck(id);
  }

  @Delete(':id/hard-delete')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiNotFoundResponse({ description: 'Category not found' })
  @ApiBadRequestResponse({
    description: 'Category has linked children or variants',
  })
  @ModulePermissions({ module: 'categories', action: 'delete' })
  async hardDelete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.hardDelete(id);
  }
}
