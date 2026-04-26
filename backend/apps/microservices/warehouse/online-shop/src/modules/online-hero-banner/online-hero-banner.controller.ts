import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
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
import { CreateOnlineHeroBannerDto } from './dto/create-online-hero-banner.dto';
import { ListOnlineHeroBannerDto } from './dto/list-online-hero-banner.dto';
import { OnlineHeroBannerResponseDto } from './dto/online-hero-banner-response.dto';
import { UploadOnlineHeroBannerImageDto } from './dto/upload-online-hero-banner-image.dto';
import { UpdateOnlineHeroBannerDto } from './dto/update-online-hero-banner.dto';
import { OnlineHeroBannerService } from './services/online-hero-banner.service';
import { toOnlineHeroBannerResponse } from './transformers/online-hero-banner.transformer';

@ApiTags('Online Hero Banners')
@ApiBearerAuth('access-token')
@Controller('api/online-hero-banners')
export class OnlineHeroBannerController {
  constructor(private readonly service: OnlineHeroBannerService) {}

  @Get('public')
  @Public()
  @ApiOperation({ summary: 'List active hero banners (public)' })
  @ApiResponse({
    status: 200,
    type: OnlineHeroBannerResponseDto,
    isArray: true,
  })
  async findPublic(): Promise<OnlineHeroBannerResponseDto[]> {
    return (await this.service.findPublic()).map((item) =>
      toOnlineHeroBannerResponse(item),
    );
  }

  @Get()
  @ApiOperation({ summary: 'List hero banners (admin)' })
  @ApiQuery({ name: 'includeInactive', required: false, type: Boolean })
  @ApiResponse({
    status: 200,
    type: OnlineHeroBannerResponseDto,
    isArray: true,
  })
  @ModulePermissions({ module: 'online-hero-banners', action: 'read' })
  async findAll(
    @Query() query: ListOnlineHeroBannerDto,
  ): Promise<OnlineHeroBannerResponseDto[]> {
    return (await this.service.findAll(query)).map((item) =>
      toOnlineHeroBannerResponse(item),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get hero banner by id (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: OnlineHeroBannerResponseDto })
  @ModulePermissions({ module: 'online-hero-banners', action: 'read' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OnlineHeroBannerResponseDto> {
    return toOnlineHeroBannerResponse(await this.service.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create hero banner (admin)' })
  @ApiBody({ type: CreateOnlineHeroBannerDto })
  @ApiResponse({ status: 201, type: OnlineHeroBannerResponseDto })
  @ModulePermissions({ module: 'online-hero-banners', action: 'create' })
  async create(
    @Body() dto: CreateOnlineHeroBannerDto,
  ): Promise<OnlineHeroBannerResponseDto> {
    return toOnlineHeroBannerResponse(await this.service.create(dto));
  }

  @Post('upload-image')
  @ApiOperation({ summary: 'Upload hero banner image and return imageUrl path' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        bannerLabel: { type: 'string', example: 'Hero section' },
        image: { type: 'string', format: 'binary' },
      },
      required: ['image'],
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
            '/uploads/online-hero-banners/hero/hero-banner-1700000000-ab12cd34.jpg',
        },
      },
    },
  })
  @ModulePermissions({ module: 'online-hero-banners', action: 'create' })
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
    @Body() dto: UploadOnlineHeroBannerImageDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ imageUrl: string }> {
    const imageUrl = await this.service.uploadImage(file, dto.bannerLabel);
    return { imageUrl };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update hero banner (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateOnlineHeroBannerDto })
  @ApiResponse({ status: 200, type: OnlineHeroBannerResponseDto })
  @ModulePermissions({ module: 'online-hero-banners', action: 'update' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOnlineHeroBannerDto,
  ): Promise<OnlineHeroBannerResponseDto> {
    return toOnlineHeroBannerResponse(await this.service.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete hero banner (admin)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 204 })
  @ModulePermissions({ module: 'online-hero-banners', action: 'delete' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}
