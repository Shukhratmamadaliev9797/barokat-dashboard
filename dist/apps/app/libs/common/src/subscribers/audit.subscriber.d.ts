import { DataSource, EntitySubscriberInterface, InsertEvent, UpdateEvent, SoftRemoveEvent, RemoveEvent } from 'typeorm';
import { ClsService } from 'nestjs-cls';
export declare class AuditSubscriber implements EntitySubscriberInterface {
    private readonly dataSource;
    private readonly cls;
    constructor(dataSource: DataSource, cls: ClsService);
    beforeInsert(event: InsertEvent<unknown>): void;
    beforeUpdate(event: UpdateEvent<unknown>): void;
    beforeSoftRemove(event: SoftRemoveEvent<unknown>): void;
    beforeRemove(event: RemoveEvent<unknown>): void;
}
