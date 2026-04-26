import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { Author } from './entities/author.entity';
import { AuthorController } from './author.controller';
import { AuthorService } from './services/author.service';

@Module({
  imports: [TypeOrmModule.forFeature([Author]), AccessControlCoreModule],
  controllers: [AuthorController],
  providers: [AuthorService],
  exports: [AuthorService],
})
export class AuthorModule {}
