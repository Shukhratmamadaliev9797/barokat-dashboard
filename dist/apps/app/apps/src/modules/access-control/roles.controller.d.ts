import { RolesService } from './services/roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
export declare class RolesController {
    private readonly service;
    constructor(service: RolesService);
    findAll(): Promise<import("@access-control/index").Role[]>;
    findOne(id: number): Promise<import("@access-control/index").Role | null>;
    create(dto: CreateRoleDto): Promise<import("@access-control/index").Role>;
    update(id: number, dto: UpdateRoleDto): Promise<import("@access-control/index").Role>;
    remove(id: number): Promise<void>;
}
