import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { Permission } from '@access-control/entities/permission.entity';
import { Role } from '@access-control/entities/role.entity';
import { User } from '@common/entities/user.entity';
import { PermissionsController } from './permissions.controller';
import { RolesController } from './roles.controller';
import { AppAccessController } from './app-access.controller';
import { PermissionsService } from './services/permissions.service';
import { RolesService } from './services/roles.service';
import { AccessControlSeeder } from './services/access-control.seeder';
import { SuperAdminSeeder } from './services/super-admin.seeder';

@Module({
  imports: [
    TypeOrmModule.forFeature([Permission, Role, User]),
    AccessControlCoreModule,
  ],
  controllers: [PermissionsController, RolesController, AppAccessController],
  providers: [
    PermissionsService,
    RolesService,
    AccessControlSeeder,
    SuperAdminSeeder,
  ],
  exports: [PermissionsService, RolesService, TypeOrmModule],
})
export class AccessControlModule {}
