import { BadRequestException } from '@nestjs/common';
import { memoryStorage } from 'multer';

export const BOOK_VARIANT_UPLOAD_IMAGE_API_BODY_SCHEMA = {
  type: 'object',
  properties: {
    bookId: { type: 'number', example: 12 },
    images: {
      type: 'array',
      items: { type: 'string', format: 'binary' },
    },
  },
  required: ['bookId', 'images'],
};

export const BOOK_VARIANT_UPLOAD_IMAGE_API_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    imageUrls: {
      type: 'array',
      items: {
        type: 'string',
        example: '/uploads/books/12-rich-dad/cover-1700000000-ab12cd34.jpg',
      },
    },
  },
};

export const BOOK_VARIANT_UPLOAD_IMAGES_INTERCEPTOR_OPTIONS = {
  storage: memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (
    _req: unknown,
    file: Express.Multer.File,
    callback: (error: Error | null, accept: boolean) => void,
  ): void => {
    if (!file.mimetype.startsWith('image/')) {
      callback(
        new BadRequestException('Faqat rasm fayl yuborish mumkin'),
        false,
      );
      return;
    }
    callback(null, true);
  },
};
