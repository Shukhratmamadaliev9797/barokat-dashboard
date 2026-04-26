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
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { Public } from '@access-control/decorators/public.decorator';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { PublisherResponseDto } from './dto/publisher-response.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';
import { UploadPublisherImageDto } from './dto/upload-publisher-image.dto';
import { PUBLISHER_ITEM_TYPES, type PublisherItemType } from './entities/publisher.entity';
import { PublisherService } from './services/publisher.service';
import { toPublisherResponse } from './transformers/publisher.transformer';

@ApiTags('Publishers')
@ApiBearerAuth('access-token')
@Controller('api/publishers')
export class PublisherController {
  constructor(private readonly service: PublisherService) {}
  private parseItemType(raw?: string): PublisherItemType | undefined {
    if (!raw) return undefined;
    const normalized = raw.trim().toLowerCase();
    return PUBLISHER_ITEM_TYPES.includes(normalized as PublisherItemType)
      ? (normalized as PublisherItemType)
      : undefined;
  }

  @Get()
  @ApiQuery({ name: 'itemType', required: false, enum: PUBLISHER_ITEM_TYPES })
  @ApiResponse({ status: 200, type: PublisherResponseDto, isArray: true })
  @ModulePermissions({ module: 'publishers', action: 'read' })
  async findAll(@Query('itemType') rawItemType?: string): Promise<PublisherResponseDto[]> {
    const itemType = this.parseItemType(rawItemType);
    const publishers = await this.service.findAll(itemType);
    return publishers.map((publisher) => toPublisherResponse(publisher));
  }

  @Get('public')
  @Public()
  @ApiQuery({ name: 'itemType', required: false, enum: PUBLISHER_ITEM_TYPES })
  @ApiResponse({ status: 200, type: PublisherResponseDto, isArray: true })
  async findAllPublic(@Query('itemType') rawItemType?: string): Promise<PublisherResponseDto[]> {
    const itemType = this.parseItemType(rawItemType);
    const publishers = await this.service.findAll(itemType);
    return publishers.map((publisher) => toPublisherResponse(publisher));
  }

  @Get('public/:id')
  @Public()
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: PublisherResponseDto })
  async findOnePublic(@Param('id', ParseIntPipe) id: number): Promise<PublisherResponseDto> {
    const publisher = await this.service.findOne(id);
    if (!publisher) {
      throw new NotFoundException('Nashriyot topilmadi');
    }
    return toPublisherResponse(publisher);
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 200, type: PublisherResponseDto })
  @ModulePermissions({ module: 'publishers', action: 'read' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PublisherResponseDto> {
    const publisher = await this.service.findOne(id);
    if (!publisher) {
      throw new NotFoundException('Nashriyot topilmadi');
    }
    return toPublisherResponse(publisher);
  }

  @Post()
  @ApiBody({ type: CreatePublisherDto })
  @ApiResponse({ status: 201, type: PublisherResponseDto })
  @ModulePermissions({ module: 'publishers', action: 'create' })
  async create(@Body() dto: CreatePublisherDto): Promise<PublisherResponseDto> {
    const publisher = await this.service.create(dto);
    return toPublisherResponse(publisher);
  }

  @Post('upload-image')
  @ApiOperation({ summary: 'Upload publisher image and return imageUrl path' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        publisherName: { type: 'string', example: 'Hilol Nashr' },
        image: { type: 'string', format: 'binary' },
      },
      required: ['publisherName', 'image'],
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
            '/uploads/publishers/hilol-nashr/publisher-1700000000-ab12cd34.jpg',
        },
      },
    },
  })
  @ModulePermissions({ module: 'publishers', action: 'create' })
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
    @Body() dto: UploadPublisherImageDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ imageUrl: string }> {
    const imageUrl = await this.service.uploadImage(dto.publisherName, file);
    return { imageUrl };
  }

  @Patch(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiBody({ type: UpdatePublisherDto })
  @ApiResponse({ status: 200, type: PublisherResponseDto })
  @ModulePermissions({ module: 'publishers', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePublisherDto,
  ): Promise<PublisherResponseDto> {
    const publisher = await this.service.update(id, dto);
    return toPublisherResponse(publisher);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', required: true, type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'publishers', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
