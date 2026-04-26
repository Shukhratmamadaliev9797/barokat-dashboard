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
import { BookService } from './services/book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookResponseDto } from './dto/book-response.dto';
import { toBookResponse } from './transformers/book.transformer';

@ApiTags('Books')
@ApiBearerAuth('access-token')
@Controller('api/books')
export class BookController {
  constructor(private readonly service: BookService) {}

  @Get()
  @ApiOperation({ summary: 'List books and products' })
  @ApiResponse({ status: 200, type: BookResponseDto, isArray: true })
  @ModulePermissions({ module: 'books', action: 'read' })
  async findAll(): Promise<BookResponseDto[]> {
    return (await this.service.findAll()).map((book) => toBookResponse(book));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get book or product by ID' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: BookResponseDto })
  @ApiResponse({ status: 404, description: 'Book not found' })
  @ModulePermissions({ module: 'books', action: 'read' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<BookResponseDto> {
    const book = await this.service.findOne(id);
    if (!book) throw new NotFoundException('Kitob topilmadi');
    return toBookResponse(book);
  }

  @Post()
  @ApiOperation({ summary: 'Create book or product' })
  @ApiBody({ type: CreateBookDto })
  @ApiResponse({ status: 201, type: BookResponseDto })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ModulePermissions({ module: 'books', action: 'create' })
  async create(@Body() dto: CreateBookDto): Promise<BookResponseDto> {
    return toBookResponse(await this.service.create(dto));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update book or product' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateBookDto })
  @ApiResponse({ status: 200, type: BookResponseDto })
  @ApiResponse({ status: 404, description: 'Book not found' })
  @ModulePermissions({ module: 'books', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookDto,
  ): Promise<BookResponseDto> {
    return toBookResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Archive book/product for warehouse visibility' })
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404, description: 'Book not found' })
  @ModulePermissions({ module: 'books', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
