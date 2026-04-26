import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserBranch } from '@common/entities/user-branch.entity';
import { PosController } from './pos.controller';
import { PosService } from './services/pos.service';
import { WorkersClientModule } from '../workers-client/workers-client.module';
import { BranchUserContextService } from '../sale-document/services/branch-user-context.service';

@Module({
  imports: [WorkersClientModule, TypeOrmModule.forFeature([UserBranch])],
  controllers: [PosController],
  providers: [PosService, BranchUserContextService],
})
export class PosModule {}
