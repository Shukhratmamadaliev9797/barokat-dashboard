import { Module } from '@nestjs/common';
import { WorkerAktSverkaController } from './worker-akt-sverka.controller';
import { WorkerAktSverkaService } from './services/worker-akt-sverka.service';

@Module({
  controllers: [WorkerAktSverkaController],
  providers: [WorkerAktSverkaService],
  exports: [WorkerAktSverkaService],
})
export class WorkerAktSverkaModule {}
