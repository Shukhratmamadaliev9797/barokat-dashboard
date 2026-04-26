import { Repository } from 'typeorm';
import { Permission } from '@access-control/entities/permission.entity';
import { CreatePermissionDto } from '../dto/create-permission.dto';
import { UpdatePermissionDto } from '../dto/update-permission.dto';
export declare class PermissionsService {
    private readonly repo;
    constructor(repo: Repository<Permission>);
    findAll(): Promise<Permission[]>;
    findByIds(ids: number[]): Promise<Permission[]>;
    findByCodes(codes: string[]): Promise<Permission[]>;
    create(dto: CreatePermissionDto): Promise<Permission>;
    update(id: number, dto: UpdatePermissionDto): Promise<Permission>;
    remove(id: number): Promise<void>;
}
