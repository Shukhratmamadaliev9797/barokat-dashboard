import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { PublisherController } from './publisher.controller';
import { Publisher } from './entities/publisher.entity';
import { PublisherService } from './services/publisher.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Publisher]),
    AccessControlCoreModule,
  ],
  controllers: [PublisherController],
  providers: [PublisherService],
  exports: [PublisherService],
})
export class PublisherModule {}
