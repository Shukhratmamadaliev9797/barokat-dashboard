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
exports.AuditSubscriber = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const nestjs_cls_1 = require("nestjs-cls");
function isAuditable(entity) {
    return !!entity && typeof entity === 'object';
}
let AuditSubscriber = class AuditSubscriber {
    dataSource;
    cls;
    constructor(dataSource, cls) {
        this.dataSource = dataSource;
        this.cls = cls;
        this.dataSource.subscribers.push(this);
    }
    beforeInsert(event) {
        const userId = this.cls.get('userId');
        const e = event.entity;
        if (!userId || !isAuditable(e))
            return;
        if ('createdBy' in e && !e.createdBy) {
            e.createdBy = userId;
        }
        if ('updatedBy' in e) {
            e.updatedBy = userId;
        }
    }
    beforeUpdate(event) {
        const userId = this.cls.get('userId');
        if (!userId)
            return;
        const target = event.entity ?? event.databaseEntity;
        if (isAuditable(target) && 'updatedBy' in target) {
            target.updatedBy = userId;
        }
    }
    beforeSoftRemove(event) {
        const userId = this.cls.get('userId');
        const target = event.entity ?? event.databaseEntity;
        if (!userId || !isAuditable(target))
            return;
        if ('deletedBy' in target && !target.deletedBy) {
            target.deletedBy = userId;
        }
    }
    beforeRemove(event) {
        const userId = this.cls.get('userId');
        const target = event.entity ?? event.databaseEntity;
        if (!userId || !isAuditable(target))
            return;
        if ('deletedBy' in target && !target.deletedBy) {
            target.deletedBy = userId;
        }
    }
};
exports.AuditSubscriber = AuditSubscriber;
exports.AuditSubscriber = AuditSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.DataSource,
        nestjs_cls_1.ClsService])
], AuditSubscriber);
//# sourceMappingURL=audit.subscriber.js.map