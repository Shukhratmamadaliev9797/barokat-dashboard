import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { CategoryController } from './category.controller';
import { Category } from './entities/category.entity';
import { CategoryService } from './services/category.service';
import { CategoryHardDeleteService } from './services/category-hard-delete.service';

@Module({
  imports: [TypeOrmModule.forFeature([Category]), AccessControlCoreModule],
  controllers: [CategoryController],
  providers: [CategoryService, CategoryHardDeleteService],
  exports: [CategoryService],
})
export class CategoryModule {}
