export function buildMainBookVariantSearchSql(params: {
  warehouseOwnershipFilter: string;
  warehouseLatestPriceFilter: string;
  incomingFilter: string;
  itemTypeFilter: string;
  collectionFilter: string;
  webVisibilityFilter: string;
  bestSellingFilter: string;
  orderByClause: string;
}): string {
  const {
    warehouseOwnershipFilter,
    warehouseLatestPriceFilter,
    incomingFilter,
    itemTypeFilter,
    collectionFilter,
    webVisibilityFilter,
    bestSellingFilter,
    orderByClause,
  } = params;

  return `
  SELECT
    bv.id,
    bv.book_id AS "bookId",
    bv.author_id AS "authorId",
    a.name AS "authorName",
    bv.publisher_id AS "publisherId",
    p.name AS "publisherName",
    bv.category_id AS "categoryId",
    c.name AS "categoryName",
    bv.sub_category_id AS "subCategoryId",
    sc.name AS "subCategoryName",
    bv.barcode,
    bv.code,
    bv.page_count AS "pageCount",
    b.title,
    b.description AS "description",
    NULLIF(b.product_name, '') AS "productName",
    b.item_type AS "itemType",
    b.unit,
    b.marking,
    CASE
      WHEN COALESCE(array_length(bv.image_url, 1), 0) > 0
      THEN bv.image_url[1]
      ELSE NULL
    END AS "imageUrl",
    bv.image_url AS "imageUrls",
    bv.cover_type AS "coverType",
    wl.name AS "writtenLanguageName",
    cl.name AS "contentLanguageName",
    lp.wholesale_price AS "wholesalePrice",
    lp.sale_price AS "salePrice",
    lp.retail_price AS "retailPrice",
    lp.cost_price AS "incomingPrice",
    COALESCE(sales.sold_quantity, 0)::text AS "soldQuantity",
    COALESCE(sales.weekly_sold_quantity, 0)::text AS "weeklySoldQuantity",
    COALESCE(sales.monthly_sold_quantity, 0)::text AS "monthlySoldQuantity",
    COALESCE((
      SELECT SUM(ib.quantity)
      FROM stock_lot ib
      WHERE ib.book_variant_id = bv.id
        AND ib."isActive" = true${warehouseOwnershipFilter}
    ), 0) AS "currentStock",
    COALESCE((
      SELECT COUNT(*)
      FROM stock_lot ib
      WHERE ib.book_variant_id = bv.id
        AND ib."isActive" = true${warehouseOwnershipFilter}
    ), 0) AS "incomingCount"
  FROM book_variant bv
  INNER JOIN book b
    ON b.id = bv.book_id
   AND b."isActive" = true
   AND b.is_visible_in_warehouse = true
  LEFT JOIN author a ON a.id = bv.author_id AND a."isActive" = true
  LEFT JOIN publisher p ON p.id = bv.publisher_id AND p."isActive" = true
  LEFT JOIN category c ON c.id = bv.category_id AND c."isActive" = true
  LEFT JOIN category sc ON sc.id = bv.sub_category_id AND sc."isActive" = true
  LEFT JOIN language wl ON wl.id = bv.written_language_id AND wl."isActive" = true
  LEFT JOIN language cl ON cl.id = bv.content_language_id AND cl."isActive" = true
  LEFT JOIN LATERAL (
    SELECT
      sl.wholesale_price,
      sl.sale_price,
      sl.retail_price,
      sl.cost_price
    FROM stock_lot sl
    WHERE sl.book_variant_id = bv.id
      AND sl."isActive" = true${warehouseLatestPriceFilter}
    ORDER BY sl.received_at DESC, sl.id DESC
    LIMIT 1
  ) lp ON true
  LEFT JOIN LATERAL (
    SELECT (
      COALESCE((
        SELECT SUM(sdl.quantity)
        FROM sale_document_line sdl
        INNER JOIN sale_document sd
          ON sd.id = sdl.sale_document_id
         AND sd."isActive" = true
         AND sd.status = 'confirmed'
        WHERE sdl.book_variant_id = bv.id
          AND sdl."isActive" = true
      ), 0)
      +
      COALESCE((
        SELECT SUM(ool.quantity)
        FROM online_order_line ool
        INNER JOIN online_order oo
          ON oo.id = ool.order_id
         AND oo."isActive" = true
         AND oo.status IN ('paid', 'delivered')
        WHERE ool.book_variant_id = bv.id
          AND ool."isActive" = true
      ), 0)
    )::numeric AS sold_quantity,
    (
      COALESCE((
        SELECT SUM(sdl.quantity)
        FROM sale_document_line sdl
        INNER JOIN sale_document sd
          ON sd.id = sdl.sale_document_id
         AND sd."isActive" = true
         AND sd.status = 'confirmed'
        WHERE sdl.book_variant_id = bv.id
          AND sdl."isActive" = true
          AND COALESCE(sd.confirmed_at, sd."createdAt") >= DATE_TRUNC('week', NOW())
      ), 0)
      +
      COALESCE((
        SELECT SUM(ool.quantity)
        FROM online_order_line ool
        INNER JOIN online_order oo
          ON oo.id = ool.order_id
         AND oo."isActive" = true
         AND oo.status IN ('paid', 'delivered')
        WHERE ool.book_variant_id = bv.id
          AND ool."isActive" = true
          AND COALESCE(oo.paid_at, oo."createdAt") >= DATE_TRUNC('week', NOW())
      ), 0)
    )::numeric AS weekly_sold_quantity,
    COALESCE((
      SELECT SUM(COALESCE(sm.quantity, 0)::numeric)
      FROM stock_movement sm
      WHERE sm.book_variant_id = bv.id
        AND sm."isActive" = true
        AND sm.direction = 'OUT'
        AND sm.source_type = 'sale'
        AND sm.moved_at >= (NOW() - INTERVAL '30 days')
    ), 0)::numeric AS monthly_sold_quantity
  ) sales ON true
  WHERE bv."isActive" = true
    AND bv.is_visible_in_warehouse = true
    ${webVisibilityFilter}
    ${incomingFilter}
    ${collectionFilter}
    AND (
      bv.barcode ILIKE $1
      OR CAST(bv.code AS TEXT) ILIKE $1
      OR b.title ILIKE $1
      OR COALESCE(b.product_name, '') ILIKE $1
    )
    ${itemTypeFilter}
    ${bestSellingFilter}
  ORDER BY ${orderByClause}
  LIMIT $2
  OFFSET $3
  `;
}

export function buildFallbackBookVariantSearchSql(params: {
  incomingFilter: string;
  itemTypeFilter: string;
  collectionFilter: string;
  webVisibilityFilter: string;
  bestSellingFilter: string;
  orderByClause: string;
}): string {
  const {
    incomingFilter,
    itemTypeFilter,
    collectionFilter,
    webVisibilityFilter,
    bestSellingFilter,
    orderByClause,
  } = params;

  return `
  SELECT
    bv.id,
    bv.book_id AS "bookId",
    bv.author_id AS "authorId",
    a.name AS "authorName",
    bv.publisher_id AS "publisherId",
    p.name AS "publisherName",
    bv.category_id AS "categoryId",
    c.name AS "categoryName",
    bv.sub_category_id AS "subCategoryId",
    sc.name AS "subCategoryName",
    bv.barcode,
    bv.code,
    bv.page_count AS "pageCount",
    b.title,
    b.description AS "description",
    NULLIF(b.product_name, '') AS "productName",
    b.item_type AS "itemType",
    b.unit,
    b.marking,
    CASE
      WHEN COALESCE(array_length(bv.image_url, 1), 0) > 0
      THEN bv.image_url[1]
      ELSE NULL
    END AS "imageUrl",
    bv.image_url AS "imageUrls",
    bv.cover_type AS "coverType",
    wl.name AS "writtenLanguageName",
    cl.name AS "contentLanguageName",
    lp.wholesale_price AS "wholesalePrice",
    lp.sale_price AS "salePrice",
    lp.retail_price AS "retailPrice",
    lp.cost_price AS "incomingPrice",
    COALESCE(sales.sold_quantity, 0)::text AS "soldQuantity",
    COALESCE(sales.weekly_sold_quantity, 0)::text AS "weeklySoldQuantity",
    COALESCE(sales.monthly_sold_quantity, 0)::text AS "monthlySoldQuantity",
    COALESCE((
      SELECT SUM(ib.quantity)
      FROM stock_lot ib
      WHERE ib.book_variant_id = bv.id
        AND ib."isActive" = true
    ), 0) AS "currentStock",
    COALESCE((
      SELECT COUNT(*)
      FROM stock_lot ib
      WHERE ib.book_variant_id = bv.id
        AND ib."isActive" = true
    ), 0) AS "incomingCount"
  FROM book_variant bv
  INNER JOIN book b
    ON b.id = bv.book_id
   AND b."isActive" = true
   AND b.is_visible_in_warehouse = true
  LEFT JOIN author a ON a.id = bv.author_id AND a."isActive" = true
  LEFT JOIN publisher p ON p.id = bv.publisher_id AND p."isActive" = true
  LEFT JOIN category c ON c.id = bv.category_id AND c."isActive" = true
  LEFT JOIN category sc ON sc.id = bv.sub_category_id AND sc."isActive" = true
  LEFT JOIN language wl ON wl.id = bv.written_language_id AND wl."isActive" = true
  LEFT JOIN language cl ON cl.id = bv.content_language_id AND cl."isActive" = true
  LEFT JOIN LATERAL (
    SELECT
      sl.wholesale_price,
      sl.sale_price,
      sl.retail_price,
      sl.cost_price
    FROM stock_lot sl
    WHERE sl.book_variant_id = bv.id
      AND sl."isActive" = true
    ORDER BY sl.received_at DESC, sl.id DESC
    LIMIT 1
  ) lp ON true
  LEFT JOIN LATERAL (
    SELECT (
      COALESCE((
        SELECT SUM(sdl.quantity)
        FROM sale_document_line sdl
        INNER JOIN sale_document sd
          ON sd.id = sdl.sale_document_id
         AND sd."isActive" = true
         AND sd.status = 'confirmed'
        WHERE sdl.book_variant_id = bv.id
          AND sdl."isActive" = true
      ), 0)
      +
      COALESCE((
        SELECT SUM(ool.quantity)
        FROM online_order_line ool
        INNER JOIN online_order oo
          ON oo.id = ool.order_id
         AND oo."isActive" = true
         AND oo.status IN ('paid', 'delivered')
        WHERE ool.book_variant_id = bv.id
          AND ool."isActive" = true
      ), 0)
    )::numeric AS sold_quantity,
    (
      COALESCE((
        SELECT SUM(sdl.quantity)
        FROM sale_document_line sdl
        INNER JOIN sale_document sd
          ON sd.id = sdl.sale_document_id
         AND sd."isActive" = true
         AND sd.status = 'confirmed'
        WHERE sdl.book_variant_id = bv.id
          AND sdl."isActive" = true
          AND COALESCE(sd.confirmed_at, sd."createdAt") >= DATE_TRUNC('week', NOW())
      ), 0)
      +
      COALESCE((
        SELECT SUM(ool.quantity)
        FROM online_order_line ool
        INNER JOIN online_order oo
          ON oo.id = ool.order_id
         AND oo."isActive" = true
         AND oo.status IN ('paid', 'delivered')
        WHERE ool.book_variant_id = bv.id
          AND ool."isActive" = true
          AND COALESCE(oo.paid_at, oo."createdAt") >= DATE_TRUNC('week', NOW())
      ), 0)
    )::numeric AS weekly_sold_quantity,
    COALESCE((
      SELECT SUM(COALESCE(sm.quantity, 0)::numeric)
      FROM stock_movement sm
      WHERE sm.book_variant_id = bv.id
        AND sm."isActive" = true
        AND sm.direction = 'OUT'
        AND sm.source_type = 'sale'
        AND sm.moved_at >= (NOW() - INTERVAL '30 days')
    ), 0)::numeric AS monthly_sold_quantity
  ) sales ON true
  WHERE bv."isActive" = true
    AND bv.is_visible_in_warehouse = true
    ${webVisibilityFilter}
    ${incomingFilter}
    ${collectionFilter}
    ${itemTypeFilter}
    ${bestSellingFilter}
  ORDER BY ${orderByClause}
  LIMIT 500
  `;
}
