import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { BookVariant } from '../book-variant/entities/book-variant.entity';
import { BookCollectionController } from './book-collection.controller';
import { BookCollectionItem } from './entities/book-collection-item.entity';
import { BookCollection } from './entities/book-collection.entity';
import { BookCollectionService } from './services/book-collection.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookCollection, BookCollectionItem, BookVariant]),
    AccessControlCoreModule,
  ],
  controllers: [BookCollectionController],
  providers: [BookCollectionService],
  exports: [BookCollectionService],
})
export class BookCollectionModule {}

