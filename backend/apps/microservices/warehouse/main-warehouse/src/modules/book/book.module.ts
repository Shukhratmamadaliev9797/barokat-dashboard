import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { BookController } from './book.controller';
import { Book } from './entities/book.entity';
import { BookService } from './services/book.service';

@Module({
  imports: [TypeOrmModule.forFeature([Book]), AccessControlCoreModule],
  controllers: [BookController],
  providers: [BookService],
  exports: [BookService],
})
export class BookModule {}
