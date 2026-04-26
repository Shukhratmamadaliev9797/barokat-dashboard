import { PermissionsService } from './services/permissions.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
export declare class PermissionsController {
    private readonly service;
    constructor(service: PermissionsService);
    findAll(): Promise<import("@access-control/index").Permission[]>;
    create(dto: CreatePermissionDto): Promise<import("@access-control/index").Permission>;
    update(id: number, dto: UpdatePermissionDto): Promise<import("@access-control/index").Permission>;
    remove(id: number): Promise<void>;
}
