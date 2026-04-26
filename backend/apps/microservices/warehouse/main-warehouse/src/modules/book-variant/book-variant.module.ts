import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { BookVariantController } from './book-variant.controller';
import { BookVariantUploadController } from './book-variant-upload.controller';
import { BookVariant } from './entities/book-variant.entity';
import { BookVariantBarcodeSupportService } from './services/book-variant-barcode-support.service';
import { BookVariantHardDeleteService } from './services/book-variant-hard-delete.service';
import { BookVariantService } from './services/book-variant.service';
import { Book } from '../book/entities/book.entity';
import { BookVariantImageService } from './services/book-variant/book-variant-image.service';
import { BookVariantQueryService } from './services/book-variant/book-variant-query.service';
import { BookVariantWriteService } from './services/book-variant/book-variant-write.service';
import { BookVariantWriteValidatorService } from './services/book-variant/book-variant-write-validator.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookVariant, Book]),
    AccessControlCoreModule,
  ],
  controllers: [BookVariantController, BookVariantUploadController],
  providers: [
    BookVariantService,
    BookVariantQueryService,
    BookVariantWriteService,
    BookVariantWriteValidatorService,
    BookVariantImageService,
    BookVariantBarcodeSupportService,
    BookVariantHardDeleteService,
  ],
  exports: [BookVariantService],
})
export class BookVariantModule {}
