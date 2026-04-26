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
import { Public } from '@access-control/decorators/public.decorator';
import { BookVariantSearchQueryDto } from './dto/book-variant-search-query.dto';
import { BookVariantSearchResponseDto } from './dto/book-variant-search-response.dto';
import { BookVariantService } from './services/book-variant.service';
import {
  BookVariantHardDeleteService,
  type BookVariantHardDeleteCheck,
} from './services/book-variant-hard-delete.service';
import { CreateBookVariantDto } from './dto/create-book-variant.dto';
import { UpdateBookVariantDto } from './dto/update-book-variant.dto';
import { BookVariantResponseDto } from './dto/book-variant-response.dto';
import { toBookVariantResponse } from './transformers/book-variant.transformer';

@ApiTags('Book Variants')
@ApiBearerAuth('access-token')
@Controller('api/book-variants')
export class BookVariantController {
  constructor(
    private readonly service: BookVariantService,
    private readonly hardDeleteService: BookVariantHardDeleteService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List book variants' })
  @ApiResponse({ status: 200, type: BookVariantResponseDto, isArray: true })
  @ModulePermissions({ module: 'book-variants', action: 'read' })
  async findAll(): Promise<BookVariantResponseDto[]> {
    return (await this.service.findAll()).map((item) =>
      toBookVariantResponse(item),
    );
  }

  @Get('search')
  @ApiOperation({
    summary: 'Search book variants by barcode or title (books + products)',
  })
  @ApiResponse({
    status: 200,
    type: BookVariantSearchResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'book-variants', action: 'read' })
  search(
    @Query() query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return this.service.search(query);
  }

  @Get('search-incoming')
  @ApiOperation({
    summary: 'Search variants for incoming flow (returns all active variants)',
  })
  @ApiResponse({
    status: 200,
    type: BookVariantSearchResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'book-variants', action: 'read' })
  searchIncoming(
    @Query() query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return this.service.searchForIncoming(query);
  }

  @Public()
  @Get('web-search')
  @ApiOperation({
    summary: 'Public web search for online storefront (books + products)',
  })
  @ApiResponse({
    status: 200,
    type: BookVariantSearchResponseDto,
    isArray: true,
  })
  webSearch(
    @Query() query: BookVariantSearchQueryDto,
  ): Promise<BookVariantSearchResponseDto[]> {
    return this.service.search({ ...query, webVisibleOnly: true });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get book variant by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: BookVariantResponseDto })
  @ApiResponse({ status: 404, description: 'Book variant not found' })
  @ModulePermissions({ module: 'book-variants', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BookVariantResponseDto> {
    const item = await this.service.findOne(id);
    if (!item) throw new NotFoundException('Book variant topilmadi');
    return toBookVariantResponse(item);
  }

  @Get(':id/hard-delete-check')
  @ApiOperation({ summary: 'Check whether book variant can be hard-deleted' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200 })
  @ModulePermissions({ module: 'book-variants', action: 'read' })
  checkHardDelete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BookVariantHardDeleteCheck> {
    return this.hardDeleteService.check(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create book variant' })
  @ApiBody({ type: CreateBookVariantDto })
  @ApiResponse({ status: 201, type: BookVariantResponseDto })
  @ApiResponse({
    status: 400,
    description: 'Validation error or duplicate data',
  })
  @ModulePermissions({ module: 'book-variants', action: 'create' })
  async create(
    @Body() dto: CreateBookVariantDto,
  ): Promise<BookVariantResponseDto> {
    return toBookVariantResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update book variant' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateBookVariantDto })
  @ApiResponse({ status: 200, type: BookVariantResponseDto })
  @ApiResponse({ status: 404, description: 'Book variant not found' })
  @ModulePermissions({ module: 'book-variants', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookVariantDto,
  ): Promise<BookVariantResponseDto> {
    return toBookVariantResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Archive book variant for warehouse visibility' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Book variant not found' })
  @ModulePermissions({ module: 'book-variants', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }

  @Delete(':id/hard-delete')
  @ApiOperation({
    summary: 'Hard-delete book variant when no linked documents exist',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({
    status: 400,
    description: 'Cannot hard-delete due to linked data',
  })
  @ModulePermissions({ module: 'book-variants', action: 'delete' })
  async hardDelete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.hardDeleteService.hardDelete(id);
  }

  @Patch(':id/restore')
  @ApiOperation({
    summary: 'Restore archived book variant to warehouse visibility',
  })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Book variant not found' })
  @ModulePermissions({ module: 'book-variants', action: 'update' })
  async restore(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.restore(id);
  }
}
