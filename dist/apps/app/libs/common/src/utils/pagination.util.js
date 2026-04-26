"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateAndFilter = paginateAndFilter;
const typeorm_1 = require("typeorm");
function dateOnlyBoundary(ymd, boundary = 'start') {
    if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd))
        return undefined;
    const [y, m, d] = ymd.split('-').map(Number);
    if (boundary === 'start')
        return new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
    return new Date(Date.UTC(y, m - 1, d, 23, 59, 59, 999));
}
async function paginateAndFilter(repo, query, baseWhere = {}) {
    const { page = 1, take = 6, search, searchField, sortField = 'createdAt', sortOrder = 'DESC', createdFrom, createdTo, } = query;
    const skip = (page - 1) * take;
    const where = { ...baseWhere };
    if (search && searchField) {
        const column = repo.metadata.findColumnWithPropertyName(searchField);
        const whereKey = searchField;
        const searchPattern = `%${search}%`;
        if (column?.type === 'uuid') {
            where[whereKey] = (0, typeorm_1.Raw)((alias) => `CAST(${alias} AS TEXT) ILIKE :search`, { search: searchPattern });
        }
        else {
            where[whereKey] = (0, typeorm_1.ILike)(searchPattern);
        }
    }
    const fromDate = dateOnlyBoundary(createdFrom, 'start');
    const toDate = dateOnlyBoundary(createdTo, 'end');
    if (fromDate && toDate && fromDate > toDate) {
        const tmp = fromDate;
        fromDate = toDate;
        toDate = tmp;
    }
    if (fromDate && toDate) {
        where.createdAt = (0, typeorm_1.Between)(fromDate, toDate);
    }
    else if (fromDate) {
        where.createdAt = (0, typeorm_1.MoreThanOrEqual)(fromDate);
    }
    else if (toDate) {
        where.createdAt = (0, typeorm_1.LessThanOrEqual)(toDate);
    }
    const order = {
        [sortField]: sortOrder,
    };
    const [entities, count] = await repo.findAndCount({
        where,
        order,
        skip,
        take,
    });
    return {
        count,
        results: entities,
        totalPages: Math.ceil(count / take),
        page: Number(page),
        take: Number(take),
    };
}
//# sourceMappingURL=pagination.util.js.map