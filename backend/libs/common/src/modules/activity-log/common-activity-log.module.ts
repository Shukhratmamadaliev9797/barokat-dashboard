import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeActionLog } from './entities/employee-action-log.entity';
import { EmployeeActionLogService } from './services/employee-action-log.service';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeActionLog])],
  providers: [EmployeeActionLogService],
  exports: [EmployeeActionLogService, TypeOrmModule],
})
export class CommonActivityLogModule {}

