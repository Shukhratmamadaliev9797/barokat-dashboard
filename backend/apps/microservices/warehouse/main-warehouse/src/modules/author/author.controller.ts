import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { AuthorService } from './services/author.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { AuthorResponseDto } from './dto/author-response.dto';
import { toAuthorResponse } from './transformers/author.transformer';
import { UploadAuthorImageDto } from './dto/upload-author-image.dto';

@ApiTags('Authors')
@ApiBearerAuth('access-token')
@Controller('api/authors')
export class AuthorController {
  constructor(private readonly service: AuthorService) {}

  @Get()
  @ApiResponse({ status: 200, type: AuthorResponseDto, isArray: true })
  @ModulePermissions({ module: 'authors', action: 'read' })
  async findAll(): Promise<AuthorResponseDto[]> {
    const authors = await this.service.findAll();
    return authors.map((author) => toAuthorResponse(author));
  }

  @Get('public')
  @Public()
  @ApiResponse({ status: 200, type: AuthorResponseDto, isArray: true })
  async findAllPublic(): Promise<AuthorResponseDto[]> {
    const authors = await this.service.findAllPublic();
    return authors.map((author) => toAuthorResponse(author));
  }

  @Get('public/:id')
  @Public()
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: AuthorResponseDto })
  async findOnePublic(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<AuthorResponseDto> {
    const author = await this.service.findOne(id);
    if (!author) {
      throw new NotFoundException('Muallif topilmadi');
    }
    return toAuthorResponse(author);
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: AuthorResponseDto })
  @ModulePermissions({ module: 'authors', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<AuthorResponseDto> {
    const author = await this.service.findOne(id);
    if (!author) {
      throw new NotFoundException('Muallif topilmadi');
    }
    return toAuthorResponse(author);
  }

  @Post()
  @ApiBody({ type: CreateAuthorDto })
  @ApiResponse({ status: 201, type: AuthorResponseDto })
  @ModulePermissions({ module: 'authors', action: 'create' })
  async create(@Body() dto: CreateAuthorDto): Promise<AuthorResponseDto> {
    const author = await this.service.create(dto);
    return toAuthorResponse(author);
  }

  @Post('upload-image')
  @ApiOperation({ summary: 'Upload author image and return imageUrl path' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        authorName: { type: 'string', example: 'Abdulla Qodiriy' },
        image: { type: 'string', format: 'binary' },
      },
      required: ['authorName', 'image'],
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
            '/uploads/authors/abdulla-qodiriy/author-1700000000-ab12cd34.jpg',
        },
      },
    },
  })
  @ModulePermissions({ module: 'authors', action: 'create' })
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
    @Body() dto: UploadAuthorImageDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ imageUrl: string }> {
    const imageUrl = await this.service.uploadImage(dto.authorName, file);
    return { imageUrl };
  }

  @Patch(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdateAuthorDto })
  @ApiResponse({ status: 200, type: AuthorResponseDto })
  @ModulePermissions({ module: 'authors', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAuthorDto,
  ): Promise<AuthorResponseDto> {
    const author = await this.service.update(id, dto);
    return toAuthorResponse(author);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'authors', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
