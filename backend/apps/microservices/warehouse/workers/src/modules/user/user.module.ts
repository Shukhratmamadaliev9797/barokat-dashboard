// src/user/user.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { AccessControlModule } from '../access-control/access-control.module';
import { CommonActivityLogModule } from '@common/modules/activity-log/common-activity-log.module';

import { User } from '@common/entities/user.entity';
import { UserBranch } from '@common/entities/user-branch.entity';
import { UserController } from './user.controller';

// Facade
import { UserService } from './services/user.service';

// Sub-services
import { UserBaseService } from './services/user-base.service';
import { UserCreateService } from './services/user-create.service';
import { UserFindAllService } from './services/user-find-all.service';
import { UserFindByUsernameService } from './services/user-find-by-username.service';
import { UserFindOneService } from './services/user-find-one.service';
import { UserDeleteService } from './services/user-delete.service';
import { UserUpdateService } from './services/user-update.service';
import { UserAuthSigningService } from './services/user-auth-signing.service';
import { UserBranchService } from './services/user-branch.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserBranch]),
    JwtModule.register({}),
    AccessControlCoreModule,
    AccessControlModule,
    CommonActivityLogModule,
  ],
  controllers: [UserController],
  providers: [
    // Facade
    UserService,

    // Sub-services
    UserBaseService,
    UserCreateService,
    UserFindAllService,
    UserFindByUsernameService,
    UserFindOneService,
    UserDeleteService,
    UserUpdateService,
    UserAuthSigningService,
    UserBranchService,
  ],
  exports: [UserService, UserBranchService],
})
export class UserModule {}
