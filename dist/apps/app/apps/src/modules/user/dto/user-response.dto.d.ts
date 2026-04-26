export declare class PermissionSummaryDto {
    id: number;
    code: string;
    module: string;
    action: string;
}
export declare class RoleSummaryDto {
    id: number;
    name: string;
    description?: string;
    permissions: PermissionSummaryDto[];
}
export declare class UserResponseDto {
    id: number;
    username: string;
    roles: RoleSummaryDto[];
    permissions: PermissionSummaryDto[];
    createdAt: Date;
    updatedAt: Date;
}
