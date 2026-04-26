export interface AccessPayload {
    sub: number;
    username: string;
    iat?: number;
    exp?: number;
}
export interface RefreshPayload {
    sub: number;
    username: string;
    iat?: number;
    exp?: number;
}
