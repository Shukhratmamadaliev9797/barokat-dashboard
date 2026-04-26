import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AccessControlService } from './services/access-control.service';
import { PermissionSyncService } from './services/permission-sync.service';
import { Permission } from './entities/permission.entity';
import { Role } from './entities/role.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Permission, Role]),
    JwtModule.register({}),
  ],
  providers: [AccessControlService, PermissionSyncService],
  exports: [AccessControlService, PermissionSyncService, TypeOrmModule, JwtModule],
})
export class AccessControlCoreModule {}
