// src/user/user.module.ts
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '@app/modules/auth/auth.module';
import { AccessControlCoreModule } from '@access-control/access-control.module';
import { AccessControlModule } from '../access-control/access-control.module';

import { User } from '@common/entities/user.entity';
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

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    forwardRef(() => AuthModule),
    AccessControlCoreModule,
    AccessControlModule,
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
  ],
  exports: [UserService],
})
export class UserModule {}
