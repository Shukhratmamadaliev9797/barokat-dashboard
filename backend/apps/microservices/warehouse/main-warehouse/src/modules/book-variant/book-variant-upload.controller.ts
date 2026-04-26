import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { BookVariantService } from './services/book-variant.service';
import { UploadBookVariantImageDto } from './dto/upload-book-variant-image.dto';
import {
  BOOK_VARIANT_UPLOAD_IMAGES_INTERCEPTOR_OPTIONS,
  BOOK_VARIANT_UPLOAD_IMAGE_API_BODY_SCHEMA,
  BOOK_VARIANT_UPLOAD_IMAGE_API_RESPONSE_SCHEMA,
} from './book-variant-upload.config';

@ApiTags('Book Variants')
@ApiBearerAuth('access-token')
@Controller('api/book-variants')
export class BookVariantUploadController {
  constructor(private readonly service: BookVariantService) {}

  @Post('upload-image')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Upload book images and return imageUrls paths' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: BOOK_VARIANT_UPLOAD_IMAGE_API_BODY_SCHEMA })
  @ApiResponse({
    status: 201,
    schema: BOOK_VARIANT_UPLOAD_IMAGE_API_RESPONSE_SCHEMA,
  })
  @ModulePermissions({ module: 'book-variants', action: 'create' })
  @UseInterceptors(
    FilesInterceptor(
      'images',
      20,
      BOOK_VARIANT_UPLOAD_IMAGES_INTERCEPTOR_OPTIONS,
    ),
  )
  async uploadImage(
    @Body() dto: UploadBookVariantImageDto,
    @UploadedFiles() files: Express.Multer.File[],
  ): Promise<{ imageUrls: string[] }> {
    const imageUrls = await this.service.uploadImages(dto.bookId, files);
    return { imageUrls };
  }
}
