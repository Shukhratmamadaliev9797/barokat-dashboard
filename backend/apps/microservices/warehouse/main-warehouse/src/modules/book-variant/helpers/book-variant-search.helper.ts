import type { Repository } from 'typeorm';
import type { BookVariantSearchQueryDto } from '../dto/book-variant-search-query.dto';
import type { BookVariantSearchResponseDto } from '../dto/book-variant-search-response.dto';
import type { BookVariant } from '../entities/book-variant.entity';
import { normalizeForBookVariantSearch } from './book-variant-search-normalize.helper';
import {
  buildFallbackBookVariantSearchSql,
  buildMainBookVariantSearchSql,
} from './book-variant-search-sql.helper';
import {
  mapBookVariantSearchRows,
  mergeAndFilterBookVariantRows,
} from './book-variant-search-map.helper';
import type { BookVariantSearchRawRow as RawRow } from './book-variant-search.types';
export async function searchBookVariants(params: {
  repo: Repository<BookVariant>;
  query: BookVariantSearchQueryDto;
}): Promise<BookVariantSearchResponseDto[]> {
  const { repo, query } = params;
  const rawQuery = (query.q ?? '').trim();
  const normalizedQuery = normalizeForBookVariantSearch(rawQuery);
  const pattern = `%${rawQuery}%`;
  const limit = Math.min(query.limit ?? 20, 50);
  const offset = Math.max(query.offset ?? 0, 0);
  const hasIncoming = query.hasIncoming ?? true;
  const useMergedPagination = rawQuery.length > 0;
  const mainQueryLimit = useMergedPagination ? limit + offset : limit;
  const mainQueryOffset = useMergedPagination ? 0 : offset;
  const sqlParams: (string | number)[] = [
    pattern,
    mainQueryLimit,
    mainQueryOffset,
  ];
  let itemTypeFilterMain = '';
  if (query.itemType === 'book' || query.itemType === 'product') {
    sqlParams.push(query.itemType);
    itemTypeFilterMain = `AND b.item_type = $${sqlParams.length}`;
  }
  let collectionFilterMain = '';
  const collectionId = Number(query.collectionId ?? 0);
  if (Number.isInteger(collectionId) && collectionId > 0) {
    sqlParams.push(collectionId);
    const collectionParam = sqlParams.length;
    collectionFilterMain = `AND EXISTS (
      SELECT 1
      FROM book_collection_item bci
      INNER JOIN book_collection bc
        ON bc.id = bci.collection_id
       AND bc."isActive" = true
      WHERE bci.book_variant_id = bv.id
        AND bci.collection_id = $${collectionParam}
        AND bci."isActive" = true
    )`;
  }
  const warehouseId = Number(query.warehouseId ?? 0);
  const hasWarehouseFilter = Number.isInteger(warehouseId) && warehouseId > 0;
  const warehouseFilterParamMain = hasWarehouseFilter
    ? (() => {
        sqlParams.push(warehouseId);
        return sqlParams.length;
      })()
    : null;
  const warehouseOwnershipFilterMain = warehouseFilterParamMain
    ? ` AND EXISTS (
          SELECT 1
          FROM stock_lot_ownership slo
          WHERE slo.stock_lot_id = ib.id
            AND slo.owner_type = 'warehouse'
            AND slo.owner_id = $${warehouseFilterParamMain}
            AND slo."isActive" = true
        )`
    : '';
  const warehouseIncomingFilterMain = warehouseFilterParamMain
    ? ` AND EXISTS (
          SELECT 1
          FROM stock_lot_ownership slo
          WHERE slo.stock_lot_id = ibx.id
            AND slo.owner_type = 'warehouse'
            AND slo.owner_id = $${warehouseFilterParamMain}
            AND slo."isActive" = true
        )`
    : '';
  const warehouseLatestPriceFilterMain = warehouseFilterParamMain
    ? ` AND EXISTS (
          SELECT 1
          FROM stock_lot_ownership slo
          WHERE slo.stock_lot_id = sl.id
            AND slo.owner_type = 'warehouse'
            AND slo.owner_id = $${warehouseFilterParamMain}
            AND slo."isActive" = true
        )`
    : '';
  const incomingFilterMain = hasIncoming
    ? `AND EXISTS (
         SELECT 1
         FROM stock_lot ibx
         WHERE ibx.book_variant_id = bv.id
           AND ibx."isActive" = true${warehouseIncomingFilterMain}
       )`
    : '';
  const webVisibilityFilterMain =
    query.webVisibleOnly === true
      ? 'AND COALESCE(bv.hide_from_web_app, false) = false'
      : '';
  const bestSellingFilterMain =
    query.bestSellingOnly === true
      ? 'AND COALESCE(sales.sold_quantity, 0) > 0'
      : '';
  const orderByClause =
    query.bestSellingOnly === true
      ? 'COALESCE(sales.sold_quantity, 0) DESC, b.title ASC'
      : 'b.title ASC';
  const rows = await repo.manager.query<RawRow[]>(
    buildMainBookVariantSearchSql({
      warehouseOwnershipFilter: warehouseOwnershipFilterMain,
      warehouseLatestPriceFilter: warehouseLatestPriceFilterMain,
      incomingFilter: incomingFilterMain,
      itemTypeFilter: itemTypeFilterMain,
      collectionFilter: collectionFilterMain,
      webVisibilityFilter: webVisibilityFilterMain,
      bestSellingFilter: bestSellingFilterMain,
      orderByClause,
    }),
    sqlParams,
  );
  const incomingFilterFallback = hasIncoming
    ? `AND EXISTS (
         SELECT 1
         FROM stock_lot ibx
         WHERE ibx.book_variant_id = bv.id
           AND ibx."isActive" = true
       )`
    : '';
  const fallbackRows =
    rawQuery && !hasWarehouseFilter
      ? await repo.manager.query<RawRow[]>(
          buildFallbackBookVariantSearchSql({
            incomingFilter: incomingFilterFallback,
            itemTypeFilter:
              query.itemType === 'book' || query.itemType === 'product'
                ? 'AND b.item_type = $1'
                : '',
            webVisibilityFilter: webVisibilityFilterMain,
            bestSellingFilter: bestSellingFilterMain,
            orderByClause,
            collectionFilter:
              Number.isInteger(collectionId) && collectionId > 0
                ? `AND EXISTS (
                     SELECT 1
                     FROM book_collection_item bci
                     INNER JOIN book_collection bc
                       ON bc.id = bci.collection_id
                      AND bc."isActive" = true
                     WHERE bci.book_variant_id = bv.id
                       AND bci.collection_id = $${
                         query.itemType === 'book' ||
                         query.itemType === 'product'
                           ? 2
                           : 1
                       }
                       AND bci."isActive" = true
                   )`
                : '',
          }),
          query.itemType === 'book' || query.itemType === 'product'
            ? Number.isInteger(collectionId) && collectionId > 0
              ? [query.itemType, collectionId]
              : [query.itemType]
            : Number.isInteger(collectionId) && collectionId > 0
            ? [collectionId]
            : [],
        )
      : [];
  const pagedRows = mergeAndFilterBookVariantRows({
    rows,
    fallbackRows,
    rawQuery,
    normalizedQuery,
    offset,
    limit,
    useMergedPagination,
  });
  return mapBookVariantSearchRows(pagedRows);
}
