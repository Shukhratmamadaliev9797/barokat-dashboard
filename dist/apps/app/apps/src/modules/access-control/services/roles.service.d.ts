import { Repository } from 'typeorm';
import { Role } from '@access-control/entities/role.entity';
import { PermissionsService } from './permissions.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { UpdateRoleDto } from '../dto/update-role.dto';
export declare class RolesService {
    private readonly repo;
    private readonly permissionsService;
    constructor(repo: Repository<Role>, permissionsService: PermissionsService);
    findAll(): Promise<Role[]>;
    findOne(id: number): Promise<Role | null>;
    findByIds(ids: number[]): Promise<Role[]>;
    findByNames(names: string[]): Promise<Role[]>;
    create(dto: CreateRoleDto): Promise<Role>;
    update(id: number, dto: UpdateRoleDto): Promise<Role>;
    remove(id: number): Promise<void>;
}
