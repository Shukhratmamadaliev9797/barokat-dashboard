import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OnlineOrderLine } from '../online-order/entities/online-order-line.entity';
import { OnlineOrder } from '../online-order/entities/online-order.entity';
import { OnlineBookCommentController } from './online-book-comment.controller';
import { OnlineBookComment } from './entities/online-book-comment.entity';
import { OnlineBookCommentService } from './services/online-book-comment.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([OnlineBookComment, OnlineOrder, OnlineOrderLine]),
  ],
  controllers: [OnlineBookCommentController],
  providers: [OnlineBookCommentService],
  exports: [OnlineBookCommentService],
})
export class OnlineBookCommentModule {}
