import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import { PaginationResult } from '@common/utils/pagination.util';
import { UserBaseService, UserView } from './user-base.service';
export declare class UserFindAllService extends UserBaseService {
    findAll(query: PaginationQueryDto): Promise<PaginationResult<UserView>>;
}
