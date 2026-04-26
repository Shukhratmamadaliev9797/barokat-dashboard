"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("../auth/auth.module");
const access_control_module_1 = require("../../../../libs/access-control/src/access-control.module");
const access_control_module_2 = require("../access-control/access-control.module");
const user_entity_1 = require("../../../../libs/common/src/entities/user.entity");
const user_controller_1 = require("./user.controller");
const user_service_1 = require("./services/user.service");
const user_base_service_1 = require("./services/user-base.service");
const user_create_service_1 = require("./services/user-create.service");
const user_find_all_service_1 = require("./services/user-find-all.service");
const user_find_by_username_service_1 = require("./services/user-find-by-username.service");
const user_find_one_service_1 = require("./services/user-find-one.service");
const user_delete_service_1 = require("./services/user-delete.service");
const user_update_service_1 = require("./services/user-update.service");
let UserModule = class UserModule {
};
exports.UserModule = UserModule;
exports.UserModule = UserModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User]),
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule),
            access_control_module_1.AccessControlCoreModule,
            access_control_module_2.AccessControlModule,
        ],
        controllers: [user_controller_1.UserController],
        providers: [
            user_service_1.UserService,
            user_base_service_1.UserBaseService,
            user_create_service_1.UserCreateService,
            user_find_all_service_1.UserFindAllService,
            user_find_by_username_service_1.UserFindByUsernameService,
            user_find_one_service_1.UserFindOneService,
            user_delete_service_1.UserDeleteService,
            user_update_service_1.UserUpdateService,
        ],
        exports: [user_service_1.UserService],
    })
], UserModule);
//# sourceMappingURL=user.module.js.map