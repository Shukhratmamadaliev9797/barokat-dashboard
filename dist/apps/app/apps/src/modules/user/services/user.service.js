"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../../../../libs/common/src/entities/user.entity");
const user_base_service_1 = require("./user-base.service");
const user_create_service_1 = require("./user-create.service");
const user_find_all_service_1 = require("./user-find-all.service");
const user_find_by_username_service_1 = require("./user-find-by-username.service");
const user_find_one_service_1 = require("./user-find-one.service");
const user_delete_service_1 = require("./user-delete.service");
const user_update_service_1 = require("./user-update.service");
let UserService = class UserService extends user_base_service_1.UserBaseService {
    creator;
    lister;
    finderOne;
    finderByUsername;
    updater;
    remover;
    constructor(usersRepository, creator, lister, finderOne, finderByUsername, updater, remover) {
        super(usersRepository);
        this.creator = creator;
        this.lister = lister;
        this.finderOne = finderOne;
        this.finderByUsername = finderByUsername;
        this.updater = updater;
        this.remover = remover;
    }
    create(dto) {
        return this.creator.create(dto);
    }
    findAll(query) {
        return this.lister.findAll(query);
    }
    findByUsername(username) {
        return this.finderByUsername.findByUsername(username);
    }
    findOne(id) {
        return this.finderOne.findOne(id);
    }
    update(id, dto) {
        return this.updater.update(id, dto);
    }
    remove(id) {
        return this.remover.remove(id);
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        user_create_service_1.UserCreateService,
        user_find_all_service_1.UserFindAllService,
        user_find_one_service_1.UserFindOneService,
        user_find_by_username_service_1.UserFindByUsernameService,
        user_update_service_1.UserUpdateService,
        user_delete_service_1.UserDeleteService])
], UserService);
//# sourceMappingURL=user.service.js.map