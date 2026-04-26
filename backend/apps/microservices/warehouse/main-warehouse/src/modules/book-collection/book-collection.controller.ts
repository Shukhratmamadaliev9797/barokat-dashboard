import {
  BadRequestException,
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
  Put,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
  ApiConsumes,
  ApiOperation,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { BookCollectionQueryDto } from './dto/book-collection-query.dto';
import { BookCollectionResponseDto } from './dto/book-collection-response.dto';
import { CreateBookCollectionDto } from './dto/create-book-collection.dto';
import { SetBookCollectionItemsDto } from './dto/set-book-collection-items.dto';
import { UpdateBookCollectionDto } from './dto/update-book-collection.dto';
import { UploadBookCollectionImageDto } from './dto/upload-book-collection-image.dto';
import { BookCollectionService } from './services/book-collection.service';
import { toBookCollectionResponse } from './transformers/book-collection.transformer';

@ApiTags('Book Collections')
@ApiBearerAuth('access-token')
@Controller('api/book-collections')
export class BookCollectionController {
  constructor(private readonly service: BookCollectionService) {}

  @Post()
  @ApiBody({ type: CreateBookCollectionDto })
  @ApiResponse({ status: 201, type: BookCollectionResponseDto })
  @ApiBadRequestResponse({ description: 'Validation xatosi' })
  @ApiConflictResponse({ description: 'Slug mavjud' })
  @ModulePermissions({ module: 'books', action: 'create' })
  async create(
    @Body() dto: CreateBookCollectionDto,
  ): Promise<BookCollectionResponseDto> {
    const created = await this.service.create(dto);
    const items = await this.service.getItems(created.id);
    return toBookCollectionResponse(created, items);
  }

  @Post('upload-image')
  @ApiOperation({ summary: 'Upload collection image and return imageUrl path' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        collectionName: { type: 'string', example: 'Hafta tovarlari' },
        image: { type: 'string', format: 'binary' },
      },
      required: ['collectionName', 'image'],
    },
  })
  @ApiResponse({
    status: 201,
    schema: {
      type: 'object',
      properties: {
        imageUrl: {
          type: 'string',
          example:
            '/uploads/collections/hafta-tovarlari/collection-1700000000-ab12cd34.jpg',
        },
      },
    },
  })
  @ModulePermissions({ module: 'books', action: 'create' })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: memoryStorage(),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (_req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          callback(
            new BadRequestException('Faqat rasm fayl yuborish mumkin'),
            false,
          );
          return;
        }
        callback(null, true);
      },
    }),
  )
  async uploadImage(
    @Body() dto: UploadBookCollectionImageDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ imageUrl: string }> {
    const imageUrl = await this.service.uploadImage(dto.collectionName, file);
    return { imageUrl };
  }

  @Get()
  @Public()
  @ApiQuery({ name: 'itemType', required: false })
  @ApiQuery({ name: 'activeNow', required: false, type: Boolean })
  @ApiResponse({ status: 200, type: BookCollectionResponseDto, isArray: true })
  async findAll(
    @Query() query: BookCollectionQueryDto,
  ): Promise<BookCollectionResponseDto[]> {
    const collections = await this.service.findAll(query);
    const responses: BookCollectionResponseDto[] = [];
    for (const collection of collections) {
      const items = await this.service.getItems(collection.id);
      responses.push(toBookCollectionResponse(collection, items));
    }
    return responses;
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: BookCollectionResponseDto })
  @ApiNotFoundResponse({ description: 'Collection topilmadi' })
  @ModulePermissions({ module: 'books', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BookCollectionResponseDto> {
    const collection = await this.service.findOne(id);
    const items = await this.service.getItems(id);
    return toBookCollectionResponse(collection, items);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateBookCollectionDto })
  @ApiResponse({ status: 200, type: BookCollectionResponseDto })
  @ApiNotFoundResponse({ description: 'Collection topilmadi' })
  @ApiBadRequestResponse({ description: 'Validation xatosi' })
  @ApiConflictResponse({ description: 'Slug mavjud' })
  @ModulePermissions({ module: 'books', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookCollectionDto,
  ): Promise<BookCollectionResponseDto> {
    const updated = await this.service.update(id, dto);
    const items = await this.service.getItems(id);
    return toBookCollectionResponse(updated, items);
  }

  @Put(':id/items')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: SetBookCollectionItemsDto })
  @ApiResponse({ status: 200, type: BookCollectionResponseDto })
  @ApiNotFoundResponse({ description: 'Collection topilmadi' })
  @ApiBadRequestResponse({ description: 'bookVariant IDlar noto`g`ri' })
  @ModulePermissions({ module: 'books', action: 'update' })
  async setItems(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SetBookCollectionItemsDto,
  ): Promise<BookCollectionResponseDto> {
    await this.service.setItems(id, dto.bookVariantIds);
    const collection = await this.service.findOne(id);
    const items = await this.service.getItems(id);
    return toBookCollectionResponse(collection, items);
  }

  @Post(':id/items/:bookVariantId')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiParam({ name: 'bookVariantId', required: true, type: Number })
  @ApiResponse({ status: 200, type: BookCollectionResponseDto })
  @ApiNotFoundResponse({ description: 'Collection topilmadi' })
  @ApiBadRequestResponse({ description: 'bookVariant noto`g`ri' })
  @ModulePermissions({ module: 'books', action: 'update' })
  async addItem(
    @Param('id', ParseIntPipe) id: number,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
  ): Promise<BookCollectionResponseDto> {
    await this.service.addItem(id, bookVariantId);
    const collection = await this.service.findOne(id);
    const items = await this.service.getItems(id);
    return toBookCollectionResponse(collection, items);
  }

  @Delete(':id/items/:bookVariantId')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiParam({ name: 'bookVariantId', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @HttpCode(HttpStatus.NO_CONTENT)
  @ModulePermissions({ module: 'books', action: 'update' })
  async removeItem(
    @Param('id', ParseIntPipe) id: number,
    @Param('bookVariantId', ParseIntPipe) bookVariantId: number,
  ): Promise<void> {
    await this.service.removeItem(id, bookVariantId);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiNotFoundResponse({ description: 'Collection topilmadi' })
  @HttpCode(HttpStatus.NO_CONTENT)
  @ModulePermissions({ module: 'books', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }

  @Delete(':id/hard-delete')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiNotFoundResponse({ description: 'Collection topilmadi' })
  @HttpCode(HttpStatus.NO_CONTENT)
  @ModulePermissions({ module: 'books', action: 'delete' })
  async hardDelete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.hardDelete(id);
  }
}
