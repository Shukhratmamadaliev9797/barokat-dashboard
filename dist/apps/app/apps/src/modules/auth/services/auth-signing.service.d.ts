import { AccessPayload, RefreshPayload } from '../helpers/token-payload.types';
import { AuthBaseService } from './auth-base.service';
type MinimalUser = {
    id: number;
    username: string;
};
export declare class AuthSigningService extends AuthBaseService {
    signTokens(user: MinimalUser): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    verifyAccess(token: string): Promise<AccessPayload>;
    verifyRefresh(token: string): Promise<RefreshPayload>;
    decodeSub(token: string): number | undefined;
}
export {};
