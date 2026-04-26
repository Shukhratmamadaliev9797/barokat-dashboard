import { UserResponseDto } from '../dto/user-response.dto';
import { User } from '@common/entities/user.entity';
import { UserView } from '../services/user-base.service';
type MappableUser = Pick<User | UserView, 'id' | 'username' | 'roles' | 'createdAt' | 'updatedAt'>;
export declare function toUserResponse(user: MappableUser): UserResponseDto;
export {};
